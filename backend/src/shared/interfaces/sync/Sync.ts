export enum SyncDirection { Push, Pull }
export enum SyncPriority { Critical, High, Normal, Background }
export enum SyncState { Pending, Processing, Completed, Failed, Conflict }
export enum ConflictStrategy { LastWriteWins, ManualResolution, AIMerge, FieldMerge }

export enum ConflictCategory {
  UpdateUpdate = 'UpdateUpdate',
  UpdateDelete = 'UpdateDelete',
  CreateDelete = 'CreateDelete',
  DuplicateCreate = 'DuplicateCreate',
  AttachmentConflict = 'AttachmentConflict'
}

export interface ISyncProvider {
  domain: string;
  getChanges(since: Date): Promise<SyncOperation[]>;
  applyChanges(operations: SyncOperation[]): Promise<SyncResult>;
  health(): Promise<boolean>;
}

export interface SyncOperation {
  operationId: string;
  entityType: string;
  entityId: string;
  operationType: 'Create' | 'Update' | 'Delete';
  payload: any;
  entityVersion: number;
  changeId: string;
  updatedBy: string;
  syncVersion: string;
  timestamp: Date;
}

export interface SyncResult {
  success: boolean;
  applied: number;
  failed: number;
  conflicts: ConflictRecord[];
}

export interface ConflictRecord {
  conflictId: string;
  operation: SyncOperation;
  serverRecord: any;
  category: ConflictCategory;
  strategyAttempted: ConflictStrategy;
  resolved: boolean;
}

// Future Stubs
export interface SyncCacheManager {}
export interface DeltaCompressor {}
export interface PayloadSerializer {}

export interface EncryptedPayload {}
export interface SignedBatch {}
export interface DeviceTrust {}
export interface SyncToken {}

export interface SyncAnalyzer {}
export interface ConflictExplainer {}
export interface SyncHealthProvider {}

export interface MultiDeviceSync {}
export interface BackgroundSync {}
export interface LiveSync {}
export interface PeerToPeerSync {}
export interface Backup {}
export interface Restore {}
