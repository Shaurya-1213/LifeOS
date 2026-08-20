import { request, assert, TestResult } from '../utils';
import { EventDeduplicationService } from '../../backend/src/shared/services/events/EventDeduplicationService';
import { EventBus } from '../../backend/src/shared/services/EventBus';
import { QueryProfiler } from '../../backend/src/core/database/QueryProfiler';

export async function runResourceStabilityTests(token: string): Promise<TestResult[]> {
  const suite = 'Resource & Memory Stability E2E';
  const results: TestResult[] = [];

  // RESOURCE-01: EventBus maintains bounded deduplication cache under high event volumes
  {
    const start = Date.now();
    try {
      const dedup = EventDeduplicationService.getInstance();
      dedup.clear();
      // Insert 12,000 synthetic events (exceeding 10,000 capacity)
      for (let i = 0; i < 12000; i++) {
        dedup.isDuplicate(`evt_res_${i}`);
      }
      const size = dedup.getCacheSize();
      assert(size <= 10000, `Expected bounded deduplication cache size <= 10000, got ${size}`);
      results.push({ suite, name: 'RESOURCE-01: Event deduplication cache maintains strict memory capacity bounds', passed: true, durationMs: Date.now() - start });
    } catch (err: any) {
      results.push({ suite, name: 'RESOURCE-01: Event deduplication cache maintains strict memory capacity bounds', passed: false, error: err.message, durationMs: Date.now() - start });
    }
  }

  // RESOURCE-02: EventBus listener subscription and unsubscription lifecycle
  {
    const start = Date.now();
    try {
      const bus = EventBus.getInstance();
      const initialCount = bus.getListenerCount('Resource:TestEvent');
      const testCb = () => {};

      bus.subscribe('Resource:TestEvent', testCb);
      assert(bus.getListenerCount('Resource:TestEvent') === initialCount + 1, 'Expected listener count increment');

      bus.unsubscribe('Resource:TestEvent', testCb);
      assert(bus.getListenerCount('Resource:TestEvent') === initialCount, 'Expected listener count return to baseline');
      results.push({ suite, name: 'RESOURCE-02: EventBus listener lifecycle cleanly adds and removes subscribers', passed: true, durationMs: Date.now() - start });
    } catch (err: any) {
      results.push({ suite, name: 'RESOURCE-02: EventBus listener lifecycle cleanly adds and removes subscribers', passed: false, error: err.message, durationMs: Date.now() - start });
    }
  }

  // RESOURCE-03: QueryProfiler history remains strictly bounded under repeated queries
  {
    const start = Date.now();
    try {
      const profiler = QueryProfiler.getInstance();
      profiler.configure({ maxHistorySize: 500 });
      // Log 1,000 queries
      for (let i = 0; i < 1000; i++) {
        profiler.record({
          collection: 'test_collection',
          operation: 'find',
          durationMs: 5.0,
          docsReturned: 10
        });
      }
      const history = profiler.getHistory();
      assert(history.length <= 500, `Expected bounded profiler history <= 500, got ${history.length}`);
      results.push({ suite, name: 'RESOURCE-03: Database QueryProfiler history buffer enforces strict ceiling capacity', passed: true, durationMs: Date.now() - start });
    } catch (err: any) {
      results.push({ suite, name: 'RESOURCE-03: Database QueryProfiler history buffer enforces strict ceiling capacity', passed: false, error: err.message, durationMs: Date.now() - start });
    }
  }

  // RESOURCE-04: AsyncLocalStorage context is isolated and cleared across sequential requests
  {
    const start = Date.now();
    try {
      const reqId1 = `req_iso_1_${Date.now()}`;
      const reqId2 = `req_iso_2_${Date.now()}`;

      const [r1, r2] = await Promise.all([
        request('/health', { headers: { 'x-request-id': reqId1, 'x-test-suite': 'true' } }),
        request('/health', { headers: { 'x-request-id': reqId2, 'x-test-suite': 'true' } })
      ]);

      assert(r1.headers['x-request-id'] === reqId1, `Expected r1 request-id ${reqId1}, got ${r1.headers['x-request-id']}`);
      assert(r2.headers['x-request-id'] === reqId2, `Expected r2 request-id ${reqId2}, got ${r2.headers['x-request-id']}`);
      results.push({ suite, name: 'RESOURCE-04: Distributed request context isolation preserves header propagation without crosstalk', passed: true, durationMs: Date.now() - start });
    } catch (err: any) {
      results.push({ suite, name: 'RESOURCE-04: Distributed request context isolation preserves header propagation without crosstalk', passed: false, error: err.message, durationMs: Date.now() - start });
    }
  }

  // RESOURCE-05: Heap memory remains stable across repeated request cycles
  {
    const start = Date.now();
    try {
      const initialMem = process.memoryUsage().heapUsed;
      // Execute 50 rapid sequential requests
      for (let i = 0; i < 50; i++) {
        await request('/health', { token, headers: { 'x-test-suite': 'true' } });
      }
      const finalMem = process.memoryUsage().heapUsed;
      const memDeltaMb = Math.round(((finalMem - initialMem) / (1024 * 1024)) * 100) / 100;
      assert(memDeltaMb < 150, `Excessive heap growth detected: ${memDeltaMb}MB`);
      results.push({ suite, name: 'RESOURCE-05: Repeated request workload executes with bounded heap memory stability', passed: true, durationMs: Date.now() - start });
    } catch (err: any) {
      results.push({ suite, name: 'RESOURCE-05: Repeated request workload executes with bounded heap memory stability', passed: false, error: err.message, durationMs: Date.now() - start });
    }
  }

  return results;
}
