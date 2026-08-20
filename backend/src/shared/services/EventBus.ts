import { EventEnvelope, EventSource } from '../interfaces/events/EventEnvelope';
import { EventDeduplicationService } from './events/EventDeduplicationService';
import { v4 as uuidv4 } from 'uuid';

type EventCallback = (envelope: EventEnvelope | any) => void;

export class EventBus {
  private static instance: EventBus;
  private listeners: Record<string, EventCallback[]> = {};

  private constructor() {}

  static getInstance(): EventBus {
    if (!EventBus.instance) {
      EventBus.instance = new EventBus();
    }
    return EventBus.instance;
  }

  subscribe(event: string, callback: EventCallback): void {
    if (!this.listeners[event]) {
      this.listeners[event] = [];
    }
    this.listeners[event].push(callback);
  }

  unsubscribe(event: string, callback: EventCallback): void {
    if (!this.listeners[event]) return;
    this.listeners[event] = this.listeners[event].filter(cb => cb !== callback);
  }

  /**
   * Publishes an event with standardized EventEnvelope wrapping and deduplication.
   */
  publish(event: string, payload: any, metadata?: { source?: EventSource; correlationId?: string; causationId?: string; depth?: number }): void {
    if (!this.listeners[event] && !this.listeners['*']) return;

    // 1. Wrap into EventEnvelope if not already wrapped
    let envelope: EventEnvelope;
    if (payload && payload.eventId && payload.eventName && payload.timestamp) {
      envelope = payload as EventEnvelope;
    } else {
      const eventId = payload?.eventId || payload?.id || uuidv4();
      const userId = payload?.userId || 'system';
      const workspaceId = payload?.workspaceId || 'default';
      const correlationId = metadata?.correlationId || payload?.correlationId || uuidv4();
      const causationId = metadata?.causationId || payload?.causationId;
      const source = metadata?.source || payload?.source || 'USER';
      const depth = typeof metadata?.depth === 'number' ? metadata.depth : (typeof payload?.depth === 'number' ? payload.depth : 0);

      envelope = {
        eventId,
        eventName: event,
        userId,
        workspaceId,
        timestamp: new Date(),
        source,
        correlationId,
        causationId,
        depth,
        payload
      };
    }

    // 2. Check Event Deduplication
    if (EventDeduplicationService.getInstance().isDuplicate(envelope.eventId)) {
      return; // Skip duplicate event processing
    }

    // 3. Dispatch to listeners
    const targetListeners = [...(this.listeners[event] || []), ...(this.listeners['*'] || [])];
    targetListeners.forEach(callback => {
      try {
        callback(envelope);
      } catch (error) {
        console.error(`Error in event listener for ${event}:`, error);
      }
    });
  }

  getListenerCount(event?: string): number {
    if (event) {
      return (this.listeners[event] || []).length;
    }
    return Object.values(this.listeners).reduce((acc, curr) => acc + curr.length, 0);
  }

  clearListeners(event?: string): void {
    if (event) {
      delete this.listeners[event];
    } else {
      this.listeners = {};
    }
  }
}
