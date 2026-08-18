export type EventSource = 'USER' | 'AUTOMATION' | 'SYNC' | 'SYSTEM';

export interface EventEnvelope<T = any> {
  eventId: string;
  eventName: string;
  userId: string;
  workspaceId: string;
  timestamp: Date;
  source: EventSource;
  correlationId: string;
  causationId?: string;
  depth?: number;
  payload: T;
}
