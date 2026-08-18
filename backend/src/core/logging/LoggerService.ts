import { AsyncLocalStorage } from 'async_hooks';

export interface RequestContext {
  requestId?: string;
  correlationId?: string;
  causationId?: string;
  userId?: string;
  workspaceId?: string;
}

export const requestContextStore = new AsyncLocalStorage<RequestContext>();

export type LogLevel = 'DEBUG' | 'INFO' | 'WARN' | 'ERROR' | 'FATAL';

export interface StructuredLog {
  timestamp: string;
  level: LogLevel;
  service: string;
  module: string;
  event: string;
  userId?: string;
  workspaceId?: string;
  correlationId?: string;
  causationId?: string;
  requestId?: string;
  durationMs?: number;
  status?: string;
  errorCode?: string;
  message?: string;
  data?: any;
}

export class LoggerService {
  private static SENSITIVE_KEYS = new Set([
    'password',
    'pass',
    'token',
    'accesstoken',
    'refreshtoken',
    'authorization',
    'jwt',
    'secret',
    'apikey',
    'api_key',
    'creditcard',
    'cvv',
    'cardnumber',
    'ssn'
  ]);

  private service: string;
  private module: string;

  constructor(service = 'LifeOS', module = 'App') {
    this.service = service;
    this.module = module;
  }

  static getLogger(module: string, service = 'LifeOS'): LoggerService {
    return new LoggerService(service, module);
  }

  static redact(obj: any): any {
    if (obj === null || obj === undefined) return obj;
    if (typeof obj === 'string') {
      // Check for JWT token pattern
      if (/^[A-Za-z0-9-_=]+\.[A-Za-z0-9-_=]+\.?[A-Za-z0-9-_.+/=]*$/.test(obj) && obj.length > 30) {
        return '[REDACTED_JWT]';
      }
      return obj;
    }
    if (typeof obj !== 'object') return obj;

    if (Array.isArray(obj)) {
      return obj.map(item => this.redact(item));
    }

    const cleaned: Record<string, any> = {};
    for (const [key, val] of Object.entries(obj)) {
      const lower = key.toLowerCase();
      if (this.SENSITIVE_KEYS.has(lower) || lower.includes('secret') || lower.includes('password') || lower.includes('token')) {
        cleaned[key] = '[REDACTED]';
      } else if (key === '__v' || key === '_doc') {
        // Strip raw mongoose internal fields
        continue;
      } else {
        cleaned[key] = this.redact(val);
      }
    }
    return cleaned;
  }

  private log(level: LogLevel, event: string, message?: string, meta: Record<string, any> = {}) {
    const ctx = requestContextStore.getStore() || {};
    const logEntry: StructuredLog = {
      timestamp: new Date().toISOString(),
      level,
      service: this.service,
      module: this.module,
      event,
      userId: meta.userId || ctx.userId,
      workspaceId: meta.workspaceId || ctx.workspaceId,
      correlationId: meta.correlationId || ctx.correlationId,
      causationId: meta.causationId || ctx.causationId,
      requestId: meta.requestId || ctx.requestId,
      durationMs: meta.durationMs,
      status: meta.status,
      errorCode: meta.errorCode,
      message,
      data: meta.data ? LoggerService.redact(meta.data) : undefined
    };

    const serialized = JSON.stringify(logEntry);
    if (level === 'ERROR' || level === 'FATAL') {
      console.error(serialized);
    } else if (level === 'WARN') {
      console.warn(serialized);
    } else {
      console.log(serialized);
    }
  }

  debug(event: string, message?: string, meta?: Record<string, any>) {
    this.log('DEBUG', event, message, meta);
  }

  info(event: string, message?: string, meta?: Record<string, any>) {
    this.log('INFO', event, message, meta);
  }

  warn(event: string, message?: string, meta?: Record<string, any>) {
    this.log('WARN', event, message, meta);
  }

  error(event: string, message?: string, meta?: Record<string, any>) {
    this.log('ERROR', event, message, meta);
  }

  fatal(event: string, message?: string, meta?: Record<string, any>) {
    this.log('FATAL', event, message, meta);
  }
}
