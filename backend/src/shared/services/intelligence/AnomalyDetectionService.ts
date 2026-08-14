import { IAnomaly, AnomalyType } from '../../interfaces/intelligence';

export class AnomalyDetectionService {
  /**
   * Deterministic rule-based anomaly detection.
   * Compares an actual value against an expected baseline and a threshold.
   */
  public static detectThresholdAnomaly(
    title: string,
    description: string,
    expectedValue: number,
    actualValue: number,
    thresholdPercentage: number, // e.g. 50 for 50% deviation allowed
    sourceDomain: string,
    relatedEntities: { entityId: string, entityType: string }[] = []
  ): IAnomaly | null {
    if (expectedValue === 0) {
      // Cannot calculate percentage deviation from 0 predictably without business context
      return null;
    }

    const deviation = Math.abs((actualValue - expectedValue) / expectedValue) * 100;
    
    if (deviation > thresholdPercentage) {
      const type = actualValue > expectedValue ? AnomalyType.SPIKE : AnomalyType.DROP;
      let severity: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL' = 'LOW';
      
      if (deviation > 200) severity = 'CRITICAL';
      else if (deviation > 100) severity = 'HIGH';
      else if (deviation > 50) severity = 'MEDIUM';

      return {
        id: `anomaly-${sourceDomain}-${Date.now()}`,
        type,
        title,
        description,
        severity,
        expectedValue,
        actualValue,
        deviation,
        sourceDomain,
        importance: Math.min(1, deviation / 200),
        confidence: 0.9,
        createdAt: new Date(),
        relatedEntities
      };
    }

    return null;
  }
}
