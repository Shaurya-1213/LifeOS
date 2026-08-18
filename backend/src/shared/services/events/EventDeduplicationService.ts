export class EventDeduplicationService {
  private static instance: EventDeduplicationService;
  private processedEvents: Map<string, number> = new Map();
  private readonly defaultTtlMs: number = 15 * 60 * 1000; // 15 minutes TTL

  private constructor() {
    // Periodic cleanup of expired event entries every 5 minutes
    setInterval(() => this.cleanup(), 5 * 60 * 1000);
  }

  public static getInstance(): EventDeduplicationService {
    if (!EventDeduplicationService.instance) {
      EventDeduplicationService.instance = new EventDeduplicationService();
    }
    return EventDeduplicationService.instance;
  }

  /**
   * Checks if an event has already been processed within the deduplication window.
   * If not seen before, registers it and returns false.
   * If already seen, returns true.
   */
  public isDuplicate(eventId: string, ttlMs?: number): boolean {
    if (!eventId) return false;

    const now = Date.now();
    const expiry = this.processedEvents.get(eventId);

    if (expiry && expiry > now) {
      return true; // Duplicate event
    }

    // Register event
    this.processedEvents.set(eventId, now + (ttlMs || this.defaultTtlMs));
    return false;
  }

  /**
   * Cleans up expired event records.
   */
  public cleanup(): void {
    const now = Date.now();
    for (const [id, expiry] of this.processedEvents.entries()) {
      if (expiry <= now) {
        this.processedEvents.delete(id);
      }
    }
  }

  /**
   * Clears all recorded events (useful for testing).
   */
  public clear(): void {
    this.processedEvents.clear();
  }
}
