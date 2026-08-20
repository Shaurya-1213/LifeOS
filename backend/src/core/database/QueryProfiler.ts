import mongoose from 'mongoose';
import { requestContextStore } from '../logging/LoggerService';
import { LoggerService } from '../logging/LoggerService';

export type QueryProfileSeverity = 'NORMAL' | 'WARNING' | 'SLOW' | 'CRITICAL';

export interface QueryProfileConfig {
  enabled: boolean;
  warningThresholdMs: number; // default: 100ms
  slowThresholdMs: number;    // default: 500ms
  criticalThresholdMs: number;// default: 1000ms
  maxHistorySize: number;     // default: 500
}

export interface QueryProfileEntry {
  id: string;
  timestamp: string;
  collection: string;
  operation: string;
  durationMs: number;
  docsExamined?: number;
  docsReturned?: number;
  filter?: Record<string, any>;
  severity: QueryProfileSeverity;
  requestId?: string;
  correlationId?: string;
  workspaceId?: string;
  userId?: string;
}

export class QueryProfiler {
  private static instance: QueryProfiler;
  private config: QueryProfileConfig = {
    enabled: true,
    warningThresholdMs: 100,
    slowThresholdMs: 500,
    criticalThresholdMs: 1000,
    maxHistorySize: 500
  };

  private history: QueryProfileEntry[] = [];
  private isInitialized = false;

  private constructor() {}

  public static getInstance(): QueryProfiler {
    if (!QueryProfiler.instance) {
      QueryProfiler.instance = new QueryProfiler();
    }
    return QueryProfiler.instance;
  }

  public configure(config: Partial<QueryProfileConfig>): void {
    this.config = { ...this.config, ...config };
  }

  public getConfig(): QueryProfileConfig {
    return { ...this.config };
  }

  public initializeMongooseHooks(): void {
    if (this.isInitialized) return;
    this.isInitialized = true;

    // Attach pre/post query profiling hooks to Mongoose
    const profiler = this;

    mongoose.plugin((schema: mongoose.Schema) => {
      // Pre-query hook
      schema.pre(['find', 'findOne', 'findOneAndUpdate', 'countDocuments', 'deleteMany', 'deleteOne', 'updateOne', 'updateMany'], function () {
        (this as any)._profilerStartTime = performance.now();
      });

      // Post-query hook
      schema.post(['find', 'findOne', 'findOneAndUpdate', 'countDocuments', 'deleteMany', 'deleteOne', 'updateOne', 'updateMany'], function (res: any) {
        const startTime = (this as any)._profilerStartTime;
        if (!startTime) return;

        const durationMs = Math.round((performance.now() - startTime) * 100) / 100;
        const collection = (this as any).mongooseCollection?.name || 'unknown';
        const operation = (this as any).op || 'query';
        const rawFilter = (this as any).getFilter ? (this as any).getFilter() : undefined;

        let docsReturned = 0;
        if (Array.isArray(res)) {
          docsReturned = res.length;
        } else if (res !== null && res !== undefined) {
          docsReturned = 1;
        }

        profiler.record({
          collection,
          operation,
          durationMs,
          docsReturned,
          filter: rawFilter
        });
      });
    });
  }

  public record(params: {
    collection: string;
    operation: string;
    durationMs: number;
    docsExamined?: number;
    docsReturned?: number;
    filter?: any;
  }): QueryProfileEntry {
    let severity: QueryProfileSeverity = 'NORMAL';
    if (params.durationMs >= this.config.criticalThresholdMs) {
      severity = 'CRITICAL';
    } else if (params.durationMs >= this.config.slowThresholdMs) {
      severity = 'SLOW';
    } else if (params.durationMs >= this.config.warningThresholdMs) {
      severity = 'WARNING';
    }

    const ctx = requestContextStore.getStore() || {};
    const sanitizedFilter = params.filter ? LoggerService.redact(params.filter) : undefined;

    const entry: QueryProfileEntry = {
      id: `qp_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`,
      timestamp: new Date().toISOString(),
      collection: params.collection,
      operation: params.operation,
      durationMs: params.durationMs,
      docsExamined: params.docsExamined,
      docsReturned: params.docsReturned,
      filter: sanitizedFilter,
      severity,
      requestId: ctx.requestId,
      correlationId: ctx.correlationId,
      workspaceId: ctx.workspaceId,
      userId: ctx.userId
    };

    if (this.config.enabled) {
      this.history.push(entry);
      if (this.history.length > this.config.maxHistorySize) {
        this.history.shift();
      }
    }

    // Log threshold warnings in structured format
    if (severity !== 'NORMAL') {
      const logger = LoggerService.getLogger('QueryProfiler', 'Database');
      logger.warn(`SLOW_DATABASE_QUERY`, `Query on '${params.collection}.${params.operation}' took ${params.durationMs}ms [${severity}]`, {
        collection: params.collection,
        operation: params.operation,
        durationMs: params.durationMs,
        severity,
        docsExamined: params.docsExamined,
        docsReturned: params.docsReturned
      });
    }

    return entry;
  }

  public getHistory(filter?: { collection?: string; severity?: QueryProfileSeverity; minDurationMs?: number }): QueryProfileEntry[] {
    let result = [...this.history];
    if (filter?.collection) {
      result = result.filter(e => e.collection === filter.collection);
    }
    if (filter?.severity) {
      result = result.filter(e => e.severity === filter.severity);
    }
    if (typeof filter?.minDurationMs === 'number') {
      result = result.filter(e => e.durationMs >= (filter.minDurationMs || 0));
    }
    return result;
  }

  public getSummaryMetrics(): {
    totalQueries: number;
    normalQueries: number;
    warningQueries: number;
    slowQueries: number;
    criticalQueries: number;
    avgDurationMs: number;
    maxDurationMs: number;
    p95DurationMs: number;
  } {
    if (this.history.length === 0) {
      return {
        totalQueries: 0,
        normalQueries: 0,
        warningQueries: 0,
        slowQueries: 0,
        criticalQueries: 0,
        avgDurationMs: 0,
        maxDurationMs: 0,
        p95DurationMs: 0
      };
    }

    const durations = this.history.map(h => h.durationMs).sort((a, b) => a - b);
    const normal = this.history.filter(h => h.severity === 'NORMAL').length;
    const warning = this.history.filter(h => h.severity === 'WARNING').length;
    const slow = this.history.filter(h => h.severity === 'SLOW').length;
    const critical = this.history.filter(h => h.severity === 'CRITICAL').length;
    const sum = durations.reduce((a, b) => a + b, 0);
    const avg = Math.round((sum / durations.length) * 100) / 100;
    const max = durations[durations.length - 1];
    const p95 = durations[Math.floor(durations.length * 0.95)] || max;

    return {
      totalQueries: this.history.length,
      normalQueries: normal,
      warningQueries: warning,
      slowQueries: slow,
      criticalQueries: critical,
      avgDurationMs: avg,
      maxDurationMs: max,
      p95DurationMs: p95
    };
  }

  public clearHistory(): void {
    this.history = [];
  }
}
