import { SyncOperation, ConflictRecord, ConflictCategory, ConflictStrategy } from '../../../interfaces/sync/Sync';

export class ConflictResolver {
  static detectAndResolve(clientOp: SyncOperation, serverPayload: any): ConflictRecord | null {
    if (!serverPayload) return null; // No conflict

    // Simple LastWriteWins logic
    const clientTime = new Date(clientOp.timestamp).getTime();
    const serverTime = new Date(serverPayload.updatedAt || 0).getTime();

    if (clientTime > serverTime) {
      // Client wins, no conflict record needed (it will overwrite)
      return null;
    } else {
      // Server wins, generate a conflict record so the UI knows
      return {
        conflictId: `conf_${Date.now()}`,
        operation: clientOp,
        serverRecord: serverPayload,
        category: ConflictCategory.UpdateUpdate,
        strategyAttempted: ConflictStrategy.LastWriteWins,
        resolved: false
      };
    }
  }
}
