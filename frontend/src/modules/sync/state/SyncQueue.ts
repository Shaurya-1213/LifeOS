import { storageAdapter } from '../../../core/storage/StorageAdapter';

export interface QueuedSyncOperation {
  operationId: string;
  entityType: string;
  entityId: string;
  operationType: 'Create' | 'Update' | 'Delete';
  payload: any;
  createdAt: string;
  retryCount: number;
  status: 'Pending' | 'Processing' | 'Failed';
  lastError?: string;
  userId?: string;
  workspaceId?: string;
}

const STORAGE_KEY = 'lifeos_sync_mutation_queue';

export class SyncQueue {
  private static queue: QueuedSyncOperation[] = [];
  private static isInitialized = false;

  static async initialize(): Promise<void> {
    if (this.isInitialized) return;
    const persisted = await storageAdapter.get<QueuedSyncOperation[]>(STORAGE_KEY);
    if (persisted && Array.isArray(persisted)) {
      this.queue = persisted;
    }
    this.isInitialized = true;
  }

  private static async persist(): Promise<void> {
    await storageAdapter.set(STORAGE_KEY, this.queue);
  }

  static async enqueue(
    op: Omit<QueuedSyncOperation, 'operationId' | 'createdAt' | 'retryCount' | 'status'>
  ): Promise<QueuedSyncOperation> {
    await this.initialize();

    const queuedOp: QueuedSyncOperation = {
      ...op,
      operationId: `op_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      createdAt: new Date().toISOString(),
      retryCount: 0,
      status: 'Pending',
    };

    // Avoid duplicate operation if identical operationId exists
    this.queue.push(queuedOp);
    await this.persist();
    return queuedOp;
  }

  static async dequeue(): Promise<QueuedSyncOperation | undefined> {
    await this.initialize();
    const pendingOp = this.queue.find(o => o.status === 'Pending');
    if (pendingOp) {
      pendingOp.status = 'Processing';
      await this.persist();
    }
    return pendingOp;
  }

  static peek(): QueuedSyncOperation | undefined {
    return this.queue.find(o => o.status === 'Pending');
  }

  static async remove(operationId: string): Promise<void> {
    await this.initialize();
    this.queue = this.queue.filter(o => o.operationId !== operationId);
    await this.persist();
  }

  static async clear(): Promise<void> {
    this.queue = [];
    await this.persist();
  }

  static async retry(operationId: string): Promise<void> {
    await this.initialize();
    const op = this.queue.find(o => o.operationId === operationId);
    if (op) {
      op.status = 'Pending';
      op.retryCount = 0;
      op.lastError = undefined;
      await this.persist();
    }
  }

  static async updateStatus(
    operationId: string,
    status: 'Pending' | 'Processing' | 'Failed',
    error?: string
  ): Promise<void> {
    await this.initialize();
    const op = this.queue.find(o => o.operationId === operationId);
    if (op) {
      op.status = status;
      if (status === 'Failed') {
        op.retryCount += 1;
        op.lastError = error;
      }
      await this.persist();
    }
  }

  static getPending(): QueuedSyncOperation[] {
    return this.queue.filter(o => o.status === 'Pending');
  }

  static getFailed(): QueuedSyncOperation[] {
    return this.queue.filter(o => o.status === 'Failed');
  }

  static getAll(): QueuedSyncOperation[] {
    return [...this.queue];
  }

  static getCount(): { pending: number; failed: number; total: number } {
    const pending = this.queue.filter(o => o.status === 'Pending').length;
    const failed = this.queue.filter(o => o.status === 'Failed').length;
    return { pending, failed, total: this.queue.length };
  }
}
