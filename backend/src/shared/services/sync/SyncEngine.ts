import { SyncProviderRegistry } from './SyncProviderRegistry';
import { ChangeDetector } from './ChangeDetector';
import { SyncCheckpointModel } from '../../../modules/sync/models/SyncCheckpoint';
import { ISyncProvider, SyncOperation, SyncResult } from '../../interfaces/sync/Sync';
import { EventBus } from '../EventBus';
import { v4 as uuidv4 } from 'uuid';
import { SyncLogModel } from '../../../modules/sync/models/SyncLog';
import { SyncConflictModel } from '../../../modules/sync/models/SyncConflict';

export class SyncEngine {
  
  static async pullChanges(userId: string, deviceId: string): Promise<SyncOperation[]> {
    const providers = SyncProviderRegistry.getInstance().getAllProviders();
    let allChanges: SyncOperation[] = [];

    const domains = providers.map(p => p.domain);
    const checkpoints = await SyncCheckpointModel.find({ userId, deviceId, domain: { $in: domains } });
    const checkpointMap = new Map(checkpoints.map(cp => [cp.domain, cp.lastSyncedAt]));
    
    const checkpointUpdates = [];

    for (const provider of providers) {
      const lastSyncedAt = checkpointMap.get(provider.domain) || new Date(0);
      
      const changes = await ChangeDetector.getChangesSince(provider, lastSyncedAt);
      allChanges = [...allChanges, ...changes];
      
      // Update Checkpoint
      checkpointUpdates.push({
        updateOne: {
          filter: { userId, deviceId, domain: provider.domain },
          update: { $set: { lastSyncedAt: new Date() } },
          upsert: true
        }
      });
    }

    if (checkpointUpdates.length > 0) {
      await SyncCheckpointModel.bulkWrite(checkpointUpdates);
    }
    
    return allChanges;
  }

  static async pushChanges(userId: string, deviceId: string, operations: SyncOperation[]): Promise<SyncResult> {
    const batchId = uuidv4();
    EventBus.getInstance().publish('Sync:SyncStarted', { batchId, deviceId });

    // 1. Create Log
    const syncLog = await SyncLogModel.create({ deviceId, userId, batchId, operations, status: 'Pending' });
    
    // 2. Group by domain
    const opsByDomain: Record<string, SyncOperation[]> = {};
    for (const op of operations) {
      const domain = op.entityType.split('_')[0]; // simple stub routing
      if (!opsByDomain[domain]) opsByDomain[domain] = [];
      opsByDomain[domain].push(op);
    }

    // 3. Delegate to providers
    let totalApplied = 0;
    let totalFailed = 0;
    const allConflicts = [];

    for (const domain of Object.keys(opsByDomain)) {
      const provider = SyncProviderRegistry.getInstance().getProvider(domain);
      if (!provider) {
        totalFailed += opsByDomain[domain].length;
        continue;
      }

      // Provider processes changes and returns conflicts using ConflictResolver internally
      const result = await provider.applyChanges(opsByDomain[domain]);
      totalApplied += result.applied;
      totalFailed += result.failed;
      allConflicts.push(...result.conflicts);
    }

    // 4. Save Conflicts
    if (allConflicts.length > 0) {
      await SyncConflictModel.insertMany(allConflicts.map(c => ({
        conflictId: c.conflictId,
        userId,
        deviceId,
        domain: c.operation.entityType,
        entityId: c.operation.entityId,
        category: c.category,
        clientPayload: c.operation.payload,
        serverPayload: c.serverRecord,
        status: 'Pending'
      })));
      EventBus.getInstance().publish('Sync:ConflictDetected', { batchId, count: allConflicts.length });
    }

    // 5. Finalize Log
    syncLog.status = totalFailed === 0 ? 'Completed' : 'Failed';
    syncLog.completedAt = new Date();
    await syncLog.save();
    
    EventBus.getInstance().publish('Sync:SyncCompleted', { batchId, applied: totalApplied });

    return { success: totalFailed === 0, applied: totalApplied, failed: totalFailed, conflicts: allConflicts };
  }
}
