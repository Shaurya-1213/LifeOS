import { Trip } from '../../../modules/travel/models/Trip';
import { Vehicle } from '../../../modules/vehicle/models/Vehicle';
import { DocumentModel } from '../../../modules/documents/models/Document';
import { Person } from '../../../modules/personal/models/Person';
import { Task } from '../../../modules/productivity/models/Task';

export interface AutomationOpportunity {
  id: string;
  title: string;
  description: string;
  triggerType: string;
  suggestedAction: string;
  confidence: number;
  requiresConfirmation: boolean;
  domain: string;
  status: 'PROPOSED' | 'DISMISSED' | 'ACCEPTED';
  createdAt: Date;
}

export class AutomationOpportunityService {
  /**
   * Detects safe automation opportunities based on active user context and personal entities.
   * NEVER silently executes workflows. Requires explicit user authorization.
   */
  public static async detectOpportunities(userId: string, workspaceId?: string): Promise<AutomationOpportunity[]> {
    const ws = workspaceId || 'default';
    const wsFilter: any = { isDeleted: { $ne: true } };
    if (ws !== 'default') {
      wsFilter.workspaceId = ws;
    } else {
      wsFilter.workspaceId = { $in: ['default', null, undefined] };
    }

    const opportunities: AutomationOpportunity[] = [];

    // Bounded lookups
    const [trips, vehicles, documents, persons, tasks] = await Promise.all([
      Trip.find(wsFilter).limit(5).lean().catch(() => []),
      Vehicle.find(wsFilter).limit(5).lean().catch(() => []),
      DocumentModel.find(wsFilter).limit(5).lean().catch(() => []),
      Person.find(wsFilter).limit(5).lean().catch(() => []),
      Task.find(wsFilter).limit(10).lean().catch(() => [])
    ]);

    // 1. Travel Trip Preparation automation proposal
    if (trips.length > 0) {
      opportunities.push({
        id: 'opp-travel-prep',
        title: 'Auto-generate Packing Checklist for Trips',
        description: 'Automatically create essential packing tasks whenever a new travel trip is scheduled.',
        triggerType: 'Travel:TripCreated',
        suggestedAction: 'Create Packing Items Checklist',
        confidence: 0.92,
        requiresConfirmation: false,
        domain: 'Travel',
        status: 'PROPOSED',
        createdAt: new Date()
      });
    }

    // 2. Contact Birthday & Anniversary reminder automation proposal
    if (persons.some((p: any) => p.dateOfBirth)) {
      opportunities.push({
        id: 'opp-contact-birthday',
        title: 'Proactive Birthday & Anniversary Reminders',
        description: 'Send high-priority notifications 3 days before personal contact milestones.',
        triggerType: 'Personal:MilestoneApproaching',
        suggestedAction: 'Queue Notification Alert',
        confidence: 0.88,
        requiresConfirmation: false,
        domain: 'Personal',
        status: 'PROPOSED',
        createdAt: new Date()
      });
    }

    // 3. Vehicle Scheduled Maintenance reminder proposal
    if (vehicles.length > 0) {
      opportunities.push({
        id: 'opp-vehicle-service',
        title: 'Milestone Service Maintenance Alert',
        description: 'Notify when odometer approaches 10,000 km routine service threshold.',
        triggerType: 'Vehicle:OdometerUpdated',
        suggestedAction: 'Create Service Reminder',
        confidence: 0.85,
        requiresConfirmation: false,
        domain: 'Vehicle',
        status: 'PROPOSED',
        createdAt: new Date()
      });
    }

    // 4. Document Expiration Warning proposal
    if (documents.some((d: any) => d.expiryDate)) {
      opportunities.push({
        id: 'opp-doc-expiry',
        title: 'Document Expiry Early Warning',
        description: 'Create task obligations 30 days prior to identification or insurance expiration.',
        triggerType: 'Document:ExpiryApproaching',
        suggestedAction: 'Schedule Renewal Task',
        confidence: 0.90,
        requiresConfirmation: false,
        domain: 'Documents',
        status: 'PROPOSED',
        createdAt: new Date()
      });
    }

    // 5. Sunday Financial & Weekly Review proposal
    opportunities.push({
      id: 'opp-weekly-finance-review',
      title: 'Weekly Sunday Financial & Task Review',
      description: 'Schedule a recurring Sunday evening briefing summarizing completed tasks and category expenses.',
      triggerType: 'Schedule:WeeklySunday',
      suggestedAction: 'Generate Weekly Summary',
      confidence: 0.80,
      requiresConfirmation: false,
      domain: 'Finance',
      status: 'PROPOSED',
      createdAt: new Date()
    });

    // 6. Sensitive Bulk Archive confirmation proposal
    opportunities.push({
      id: 'opp-bulk-task-cleanup',
      title: 'Monthly Completed Tasks Archive',
      description: 'Archive tasks completed over 30 days ago to keep active task lists lightweight.',
      triggerType: 'Schedule:Monthly',
      suggestedAction: 'Archive Completed Tasks',
      confidence: 0.75,
      requiresConfirmation: true, // Sensitive operation strictly requires user confirmation gate
      domain: 'Productivity',
      status: 'PROPOSED',
      createdAt: new Date()
    });

    return opportunities;
  }
}
