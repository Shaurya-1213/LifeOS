export interface IAuditProvider {
  logEvent(event: AuditEvent): Promise<void>;
  getEvents(filter: unknown): Promise<AuditEvent[]>;
}

export interface AuditEvent {
  userId: string;
  workspaceId?: string;
  action: string;
  resourceType?: string;
  resourceId?: string;
  severity: string;
  timestamp: Date;
  metadata?: unknown;
  ipAddress?: string;
  userAgent?: string;
}
