import { BehaviorSignal } from '../../interfaces/personalization/index';
import { SignalType } from '../../constants/PersonalizationEnums';

export class BehaviorSignalProcessor {
  // Configurable 30-day half-life for exponential decay
  private static readonly HALF_LIFE_DAYS = 30;
  private static readonly DECAY_CONSTANT = Math.LN2 / BehaviorSignalProcessor.HALF_LIFE_DAYS;

  // Base weights for signals
  private static readonly BASE_WEIGHTS: Record<SignalType, number> = {
    [SignalType.SearchPerformed]: 1,
    [SignalType.SearchResultOpened]: 3,
    [SignalType.WidgetOpened]: 1,
    [SignalType.WidgetPinned]: 5,
    [SignalType.WidgetUnpinned]: -2,
    [SignalType.WidgetCollapsed]: -2,
    [SignalType.NotificationOpened]: 2,
    [SignalType.NotificationDismissed]: -2,
    [SignalType.InsightOpened]: 3,
    [SignalType.InsightDismissed]: -2,
    [SignalType.RecommendationOpened]: 3,
    [SignalType.RecommendationDismissed]: -2,
    [SignalType.RecommendationAccepted]: 5,
    [SignalType.ScreenVisited]: 1,
    [SignalType.QuickActionUsed]: 3,
    [SignalType.AssistantToolUsed]: 2,
    [SignalType.PreferenceChanged]: 5,
    [SignalType.ActivityCreated]: 4,
    [SignalType.ActivityViewed]: 2,
    [SignalType.FavoriteAdded]: 5,
    [SignalType.FavoriteRemoved]: -1,
    [SignalType.TimelineInteracted]: 3
  };

  /**
   * Calculates the decayed weight of a signal based on its age.
   * effectiveScore = baseWeight * e^(-λ * ageInDays)
   */
  public static calculateDecayedWeight(signal: BehaviorSignal, now: Date = new Date()): number {
    const baseWeight = signal.weight ?? this.BASE_WEIGHTS[signal.signalType as SignalType] ?? 1;
    const ageInMs = now.getTime() - new Date(signal.timestamp).getTime();
    const ageInDays = Math.max(0, ageInMs / (1000 * 60 * 60 * 24));
    
    return baseWeight * Math.exp(-this.DECAY_CONSTANT * ageInDays);
  }

  public static getBaseWeight(signalType: SignalType): number {
    return this.BASE_WEIGHTS[signalType] ?? 1;
  }
}
