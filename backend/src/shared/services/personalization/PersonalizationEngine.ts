import { EventBus } from '../EventBus';
import { BehaviorSignalModel } from '../../../modules/personalization/models/BehaviorSignal';
import { PersonalizationProfileModel } from '../../../modules/personalization/models/PersonalizationProfile';
import { BehaviorSignalProcessor } from './BehaviorSignalProcessor';
import { AffinityService } from './AffinityService';
import { SignalType } from '../../constants/PersonalizationEnums';

export class PersonalizationEngine {
  private affinityService: AffinityService;

  constructor() {
    this.affinityService = new AffinityService();
  }

  public async recordSignal(workspaceId: string, signalType: SignalType, source: string, payload: { userId?: string, entityType?: string, entityId?: string, metadata?: any }) {
    const weight = BehaviorSignalProcessor.getBaseWeight(signalType);
    
    const signal = await BehaviorSignalModel.create({
      workspaceId,
      userId: payload.userId,
      signalType,
      source,
      entityType: payload.entityType,
      entityId: payload.entityId,
      metadata: payload.metadata,
      weight
    });

    EventBus.getInstance().publish('BehaviorSignalRecorded', signal);

    // Trigger async recalculation (fire and forget for now)
    this.affinityService.recalculateAffinities(workspaceId, payload.userId).catch(e => console.error(e));
  }

  public async getProfile(workspaceId: string, userId?: string) {
    const query = userId ? { workspaceId, userId } : { workspaceId, userId: { $exists: false } };
    return PersonalizationProfileModel.findOne(query);
  }

  public async resetPersonalization(workspaceId: string, userId?: string) {
    const query = userId ? { workspaceId, userId } : { workspaceId, userId: { $exists: false } };
    
    await BehaviorSignalModel.deleteMany(query);
    
    await PersonalizationProfileModel.updateOne(query, {
      $set: {
        domainAffinities: [],
        preferences: {},
        dashboardPreferences: {},
        searchPreferences: {},
        notificationPreferences: {},
        intelligencePreferences: {},
        assistantPreferences: {}
      }
    });

    EventBus.getInstance().publish('PersonalizationReset', { workspaceId, userId });
  }
}
