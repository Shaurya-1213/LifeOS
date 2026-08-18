import crypto from 'crypto';
import { SyncConflictModel, ISyncConflict, ResolutionStrategy } from '../models/SyncConflict';
import { LoggerService } from '../../../core/logging/LoggerService';

export class SyncConflictService {
  private static instance: SyncConflictService;
  private logger = LoggerService.getLogger('SyncConflictService');

  static getInstance(): SyncConflictService {
    if (!this.instance) {
      this.instance = new SyncConflictService();
    }
    return this.instance;
  }

  async detectConflict(params: {
    workspaceId: string;
    userId: string;
    entityType: string;
    entityId: string;
    serverData: Record<string, any>;
    clientData: Record<string, any>;
    baseVersion?: number;
    serverVersion: number;
    clientVersion: number;
  }): Promise<ISyncConflict> {
    const conflictId = `conf_${Date.now()}_${crypto.randomBytes(4).toString('hex')}`;
    const diffSummary: string[] = [];

    const allKeys = new Set([...Object.keys(params.serverData || {}), ...Object.keys(params.clientData || {})]);
    for (const key of allKeys) {
      if (key === '_id' || key === 'updatedAt' || key === '__v' || key === 'version') continue;
      const sVal = params.serverData?.[key];
      const cVal = params.clientData?.[key];
      if (JSON.stringify(sVal) !== JSON.stringify(cVal)) {
        diffSummary.push(`Field '${key}': server='${JSON.stringify(sVal)}' vs client='${JSON.stringify(cVal)}'`);
      }
    }

    const hasConflictingChanges = diffSummary.length > 0;
    const initialStatus = hasConflictingChanges ? 'USER_REVIEW' : 'AUTO_RESOLVED';

    const conflict = await SyncConflictModel.create({
      conflictId,
      workspaceId: params.workspaceId,
      userId: params.userId,
      entityType: params.entityType,
      entityId: params.entityId,
      status: initialStatus,
      baseVersion: params.baseVersion || 1,
      serverVersion: params.serverVersion,
      clientVersion: params.clientVersion,
      serverData: params.serverData,
      clientData: params.clientData,
      diffSummary
    });

    this.logger.warn('SYNC_CONFLICT_DETECTED', `Sync conflict detected for ${params.entityType}:${params.entityId}`, {
      workspaceId: params.workspaceId,
      data: { conflictId, diffCount: diffSummary.length, status: initialStatus }
    });

    return conflict;
  }

  async getPendingConflicts(workspaceId: string): Promise<ISyncConflict[]> {
    return SyncConflictModel.find({
      workspaceId,
      status: { $in: ['PENDING', 'USER_REVIEW'] }
    }).sort({ createdAt: -1 });
  }

  async resolveConflict(params: {
    conflictId: string;
    workspaceId: string;
    resolutionStrategy: ResolutionStrategy;
    customData?: Record<string, any>;
    resolvedBy?: string;
  }): Promise<ISyncConflict> {
    const conflict = await SyncConflictModel.findOne({
      conflictId: params.conflictId,
      workspaceId: params.workspaceId
    });

    if (!conflict) {
      throw new Error(`Conflict '${params.conflictId}' not found in workspace`);
    }

    let resolvedData = params.customData;
    if (!resolvedData) {
      if (params.resolutionStrategy === 'SERVER_WINS') {
        resolvedData = conflict.serverData;
      } else if (params.resolutionStrategy === 'CLIENT_WINS') {
        resolvedData = conflict.clientData;
      } else {
        // Simple merge
        resolvedData = { ...conflict.serverData, ...conflict.clientData };
      }
    }

    conflict.status = 'RESOLVED';
    conflict.resolutionStrategy = params.resolutionStrategy;
    conflict.resolvedData = resolvedData;
    conflict.resolvedBy = params.resolvedBy || 'user';
    conflict.resolvedAt = new Date();
    await conflict.save();

    this.logger.info('SYNC_CONFLICT_RESOLVED', `Conflict ${params.conflictId} resolved via ${params.resolutionStrategy}`, {
      workspaceId: params.workspaceId,
      data: { conflictId: params.conflictId, strategy: params.resolutionStrategy }
    });

    return conflict;
  }

  async discardConflict(conflictId: string, workspaceId: string): Promise<ISyncConflict> {
    const conflict = await SyncConflictModel.findOne({ conflictId, workspaceId });
    if (!conflict) {
      throw new Error(`Conflict '${conflictId}' not found in workspace`);
    }

    conflict.status = 'DISCARDED';
    conflict.resolvedAt = new Date();
    await conflict.save();

    this.logger.info('SYNC_CONFLICT_DISCARDED', `Conflict ${conflictId} discarded`, {
      workspaceId,
      data: { conflictId }
    });

    return conflict;
  }
}
