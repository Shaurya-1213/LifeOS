export class SyncQueue {
  // Stub for local persistence (e.g., SQLite or MMKV)
  static enqueue(operation: any) {
    console.log('Enqueued operation:', operation.operationId);
  }
}

export class SyncStatusManager {
  // Stub for network listener integration (NetInfo)
  static checkConnectivity() {
    return true; 
  }
}
