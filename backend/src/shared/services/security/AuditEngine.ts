import { IAuditProvider, AuditEvent } from '../../interfaces/security/Audit';
import { AuditLogModel } from '../../../modules/security/models/AuditLog';
import { EventBus } from '../EventBus';

export class AuditEngine implements IAuditProvider {
  private static instance: AuditEngine;
  private eventBus: EventBus;

  private constructor() {
    this.eventBus = EventBus.getInstance();
  }

  static getInstance(): AuditEngine {
    if (!AuditEngine.instance) {
      AuditEngine.instance = new AuditEngine();
    }
    return AuditEngine.instance;
  }

  async logEvent(event: AuditEvent): Promise<void> {
    try {
      // Create Audit Log in MongoDB
      const log = await AuditLogModel.create({
        userId: event.userId,
        workspaceId: event.workspaceId,
        action: event.action,
        resourceType: event.resourceType,
        resourceId: event.resourceId,
        severity: event.severity,
        timestamp: event.timestamp || new Date(),
        metadata: this.sanitizeMetadata(event.metadata),
        ipAddress: event.ipAddress,
        userAgent: event.userAgent
      });

      // Publish to EventBus
      this.eventBus.publish('AuditCreated', log.toJSON());
      
      // Also publish specific action event
      this.eventBus.publish(`Audit:${event.action}`, log.toJSON());

    } catch (error) {
      console.error('Failed to log audit event:', error);
      // In production, we might want to fail-safe to a local file or standard out if DB is down.
    }
  }

  async getEvents(filter: any = {}): Promise<AuditEvent[]> {
    const limit = Math.max(1, Math.min(filter.limit || 50, 100));
    const skip = Math.max(0, filter.skip || 0);
    const queryFilter = { ...filter, isDeleted: false };
    delete queryFilter.limit;
    delete queryFilter.skip;
    return AuditLogModel.find(queryFilter).sort({ timestamp: -1 }).skip(skip).limit(limit).lean();
  }

  private sanitizeMetadata(metadata: any): any {
    if (!metadata) return metadata;
    // Deep clone to avoid mutating original
    const sanitized = JSON.parse(JSON.stringify(metadata));
    
    // List of keys to redact
    const sensitiveKeys = ['password', 'secret', 'token', 'apiKey', 'key', 'hash'];

    const redact = (obj: any) => {
      for (const key in obj) {
        if (typeof obj[key] === 'object' && obj[key] !== null) {
          redact(obj[key]);
        } else if (sensitiveKeys.some(sk => key.toLowerCase().includes(sk))) {
          obj[key] = '[REDACTED]';
        }
      }
    };

    if (typeof sanitized === 'object') {
      redact(sanitized);
    }
    return sanitized;
  }
}

export const auditEngine = AuditEngine.getInstance();
