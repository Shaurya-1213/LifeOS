import { SignalType } from '../../constants/PersonalizationEnums';

export interface BehaviorSignal {
  userId?: string;
  workspaceId: string;
  signalType: SignalType;
  source: string;
  entityType?: string;
  entityId?: string;
  metadata?: Record<string, any>;
  timestamp: Date;
  weight?: number; // Base weight computed during ingestion
}
