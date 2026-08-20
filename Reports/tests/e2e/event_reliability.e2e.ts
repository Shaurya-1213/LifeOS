import { request, assert, TestResult } from '../utils';
import { EventBus } from '../../backend/src/shared/services/EventBus';
import { EventDeduplicationService } from '../../backend/src/shared/services/events/EventDeduplicationService';

export async function runEventReliabilityTests(token: string): Promise<TestResult[]> {
  const results: TestResult[] = [];
  const suite = 'Event Reliability & Deduplication E2E';

  const runTest = async (name: string, fn: () => Promise<void>) => {
    const start = Date.now();
    try {
      await fn();
      results.push({ suite, name, passed: true, durationMs: Date.now() - start });
    } catch (e: any) {
      results.push({ suite, name, passed: false, error: e.message, durationMs: Date.now() - start });
    }
  };

  const ws = 'ws_event_rel';

  // EVENT-01: Duplicate event delivery ignored by deduplication layer
  await runTest('EVENT-01: Duplicate event delivery ignored by EventDeduplicationService', async () => {
    EventDeduplicationService.getInstance().clear();
    const eventId = `test_event_dup_${Date.now()}`;
    
    let invocationCount = 0;
    const testListener = () => {
      invocationCount++;
    };

    EventBus.getInstance().subscribe('Test:EventDeduplication', testListener);

    // Publish event first time
    EventBus.getInstance().publish('Test:EventDeduplication', {
      eventId,
      userId: 'test_user',
      workspaceId: ws,
      data: 'first'
    });

    // Publish exact same eventId second time
    EventBus.getInstance().publish('Test:EventDeduplication', {
      eventId,
      userId: 'test_user',
      workspaceId: ws,
      data: 'second'
    });

    EventBus.getInstance().unsubscribe('Test:EventDeduplication', testListener);

    await assert(invocationCount === 1, `Expected exactly 1 listener invocation, got ${invocationCount}`);
  });

  // EVENT-02: Event envelope contains workspace context
  await runTest('EVENT-02: Event envelope automatically wraps and preserves workspace context', async () => {
    let capturedEnvelope: any = null;
    const testListener = (envelope: any) => {
      capturedEnvelope = envelope;
    };

    EventBus.getInstance().subscribe('Test:WorkspaceContext', testListener);

    EventBus.getInstance().publish('Test:WorkspaceContext', {
      userId: 'test_user_envelope',
      workspaceId: ws,
      payload: { item: 'sample' }
    });

    EventBus.getInstance().unsubscribe('Test:WorkspaceContext', testListener);

    await assert(!!capturedEnvelope, 'Expected envelope to be captured');
    await assert(capturedEnvelope.workspaceId === ws, 'Expected workspaceId preserved in envelope');
    await assert(!!capturedEnvelope.eventId, 'Expected generated eventId in envelope');
    await assert(!!capturedEnvelope.timestamp, 'Expected timestamp in envelope');
  });

  // EVENT-03: Event correlation ID preserved across envelope
  await runTest('EVENT-03: Event correlation ID is generated and preserved across event envelope', async () => {
    const correlationId = `corr_test_${Date.now()}`;
    let capturedCorrelation = '';

    const testListener = (envelope: any) => {
      capturedCorrelation = envelope.correlationId;
    };

    EventBus.getInstance().subscribe('Test:Correlation', testListener);

    EventBus.getInstance().publish('Test:Correlation', {
      workspaceId: ws,
      payload: { value: 42 }
    }, { correlationId });

    EventBus.getInstance().unsubscribe('Test:Correlation', testListener);

    await assert(capturedCorrelation === correlationId, 'Expected correlationId in event envelope');
  });

  // EVENT-04: Causation chain preserved
  await runTest('EVENT-04: Causation chain tracks parent event ID', async () => {
    const parentEventId = `parent_evt_${Date.now()}`;
    let capturedCausation = '';

    const testListener = (envelope: any) => {
      capturedCausation = envelope.causationId;
    };

    EventBus.getInstance().subscribe('Test:Causation', testListener);

    EventBus.getInstance().publish('Test:Causation', {
      workspaceId: ws,
      title: 'Child action'
    }, { causationId: parentEventId });

    EventBus.getInstance().unsubscribe('Test:Causation', testListener);

    await assert(capturedCausation === parentEventId, 'Expected causationId matching parent event');
  });

  // EVENT-05: Unauthenticated event envelope defaults workspace safely
  await runTest('EVENT-05: Missing workspace in raw payload defaults safely without crashes', async () => {
    let capturedEnvelope: any = null;
    const testListener = (envelope: any) => {
      capturedEnvelope = envelope;
    };

    EventBus.getInstance().subscribe('Test:SafeDefaults', testListener);

    EventBus.getInstance().publish('Test:SafeDefaults', {
      foo: 'bar'
    });

    EventBus.getInstance().unsubscribe('Test:SafeDefaults', testListener);

    await assert(!!capturedEnvelope, 'Expected envelope');
    await assert(capturedEnvelope.workspaceId === 'default', 'Expected default workspace fallback');
  });

  // EVENT-06: Event payload handles sensitive structures safely
  await runTest('EVENT-06: Event deduplication registry cleans up expired events correctly', async () => {
    const dedup = EventDeduplicationService.getInstance();
    const tempId = `temp_evt_${Date.now()}`;
    
    // Register with 1ms TTL
    dedup.isDuplicate(tempId, 1);
    await new Promise(r => setTimeout(r, 10));
    dedup.cleanup();

    const isDupAfterExpiry = dedup.isDuplicate(tempId, 1000);
    await assert(isDupAfterExpiry === false, 'Expected expired event to be re-registerable after TTL');
  });

  return results;
}
