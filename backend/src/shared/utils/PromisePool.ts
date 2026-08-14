export interface PromisePoolOptions {
  concurrency?: number;
}

export class PromisePool {
  /**
   * Executes an array of items using a worker function with bounded concurrency.
   * Resolves with an array of settled results to prevent a single failure from aborting the entire batch.
   */
  static async mapSettled<T, R>(
    items: T[],
    worker: (item: T) => Promise<R>,
    options: PromisePoolOptions = { concurrency: 5 }
  ): Promise<PromiseSettledResult<R>[]> {
    const results: PromiseSettledResult<R>[] = new Array(items.length);
    let currentIndex = 0;

    const executeWorker = async (): Promise<void> => {
      while (currentIndex < items.length) {
        const index = currentIndex++;
        const item = items[index];
        try {
          const value = await worker(item);
          results[index] = { status: 'fulfilled', value };
        } catch (reason) {
          results[index] = { status: 'rejected', reason };
        }
      }
    };

    const workers: Promise<void>[] = [];
    const poolSize = Math.min(options.concurrency || 5, items.length);

    for (let i = 0; i < poolSize; i++) {
      workers.push(executeWorker());
    }

    await Promise.all(workers);
    return results;
  }
}
