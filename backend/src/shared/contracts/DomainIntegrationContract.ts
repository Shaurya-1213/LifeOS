export type CapabilityRequirement = 'REQUIRED' | 'OPTIONAL' | 'NOT_APPLICABLE';

export type DomainCapability =
  | 'CRUD'
  | 'WORKSPACE_ISOLATION'
  | 'SOFT_DELETE'
  | 'ARCHIVE_RESTORE'
  | 'ACTIVITY_TRACKING'
  | 'FAVORITES'
  | 'RECENTLY_VIEWED'
  | 'SEARCH_INDEX'
  | 'INTELLIGENCE_INSIGHTS'
  | 'AUTOMATION_ACTIONS'
  | 'SYNC_RESILIENCE'
  | 'AI_CONTEXT'
  | 'DEEP_LINKING';

export interface DomainContractDefinition {
  domain: string;
  primaryModel: string;
  capabilities: Record<DomainCapability, CapabilityRequirement>;
}

export const DOMAIN_CONTRACTS: Record<string, DomainContractDefinition> = {
  Travel: {
    domain: 'Travel',
    primaryModel: 'Trip',
    capabilities: {
      CRUD: 'REQUIRED',
      WORKSPACE_ISOLATION: 'REQUIRED',
      SOFT_DELETE: 'REQUIRED',
      ARCHIVE_RESTORE: 'REQUIRED',
      ACTIVITY_TRACKING: 'REQUIRED',
      FAVORITES: 'REQUIRED',
      RECENTLY_VIEWED: 'REQUIRED',
      SEARCH_INDEX: 'REQUIRED',
      INTELLIGENCE_INSIGHTS: 'REQUIRED',
      AUTOMATION_ACTIONS: 'REQUIRED',
      SYNC_RESILIENCE: 'REQUIRED',
      AI_CONTEXT: 'REQUIRED',
      DEEP_LINKING: 'REQUIRED'
    }
  },
  Personal: {
    domain: 'Personal',
    primaryModel: 'Contact',
    capabilities: {
      CRUD: 'REQUIRED',
      WORKSPACE_ISOLATION: 'REQUIRED',
      SOFT_DELETE: 'REQUIRED',
      ARCHIVE_RESTORE: 'REQUIRED',
      ACTIVITY_TRACKING: 'REQUIRED',
      FAVORITES: 'REQUIRED',
      RECENTLY_VIEWED: 'REQUIRED',
      SEARCH_INDEX: 'REQUIRED',
      INTELLIGENCE_INSIGHTS: 'REQUIRED',
      AUTOMATION_ACTIONS: 'REQUIRED',
      SYNC_RESILIENCE: 'REQUIRED',
      AI_CONTEXT: 'REQUIRED',
      DEEP_LINKING: 'REQUIRED'
    }
  },
  Memories: {
    domain: 'Memories',
    primaryModel: 'Memory',
    capabilities: {
      CRUD: 'REQUIRED',
      WORKSPACE_ISOLATION: 'REQUIRED',
      SOFT_DELETE: 'REQUIRED',
      ARCHIVE_RESTORE: 'REQUIRED',
      ACTIVITY_TRACKING: 'REQUIRED',
      FAVORITES: 'REQUIRED',
      RECENTLY_VIEWED: 'REQUIRED',
      SEARCH_INDEX: 'REQUIRED',
      INTELLIGENCE_INSIGHTS: 'OPTIONAL',
      AUTOMATION_ACTIONS: 'OPTIONAL',
      SYNC_RESILIENCE: 'REQUIRED',
      AI_CONTEXT: 'REQUIRED',
      DEEP_LINKING: 'REQUIRED'
    }
  },
  Vehicle: {
    domain: 'Vehicle',
    primaryModel: 'Vehicle',
    capabilities: {
      CRUD: 'REQUIRED',
      WORKSPACE_ISOLATION: 'REQUIRED',
      SOFT_DELETE: 'REQUIRED',
      ARCHIVE_RESTORE: 'REQUIRED',
      ACTIVITY_TRACKING: 'REQUIRED',
      FAVORITES: 'REQUIRED',
      RECENTLY_VIEWED: 'REQUIRED',
      SEARCH_INDEX: 'REQUIRED',
      INTELLIGENCE_INSIGHTS: 'REQUIRED',
      AUTOMATION_ACTIONS: 'REQUIRED',
      SYNC_RESILIENCE: 'REQUIRED',
      AI_CONTEXT: 'REQUIRED',
      DEEP_LINKING: 'REQUIRED'
    }
  },
  Finance: {
    domain: 'Finance',
    primaryModel: 'Transaction',
    capabilities: {
      CRUD: 'REQUIRED',
      WORKSPACE_ISOLATION: 'REQUIRED',
      SOFT_DELETE: 'REQUIRED',
      ARCHIVE_RESTORE: 'REQUIRED',
      ACTIVITY_TRACKING: 'REQUIRED',
      FAVORITES: 'OPTIONAL',
      RECENTLY_VIEWED: 'REQUIRED',
      SEARCH_INDEX: 'REQUIRED',
      INTELLIGENCE_INSIGHTS: 'REQUIRED',
      AUTOMATION_ACTIONS: 'REQUIRED',
      SYNC_RESILIENCE: 'REQUIRED',
      AI_CONTEXT: 'REQUIRED',
      DEEP_LINKING: 'REQUIRED'
    }
  },
  Food: {
    domain: 'Food',
    primaryModel: 'FoodItem',
    capabilities: {
      CRUD: 'REQUIRED',
      WORKSPACE_ISOLATION: 'REQUIRED',
      SOFT_DELETE: 'REQUIRED',
      ARCHIVE_RESTORE: 'REQUIRED',
      ACTIVITY_TRACKING: 'REQUIRED',
      FAVORITES: 'REQUIRED',
      RECENTLY_VIEWED: 'REQUIRED',
      SEARCH_INDEX: 'REQUIRED',
      INTELLIGENCE_INSIGHTS: 'REQUIRED',
      AUTOMATION_ACTIONS: 'REQUIRED',
      SYNC_RESILIENCE: 'REQUIRED',
      AI_CONTEXT: 'REQUIRED',
      DEEP_LINKING: 'REQUIRED'
    }
  },
  Entertainment: {
    domain: 'Entertainment',
    primaryModel: 'MediaItem',
    capabilities: {
      CRUD: 'REQUIRED',
      WORKSPACE_ISOLATION: 'REQUIRED',
      SOFT_DELETE: 'REQUIRED',
      ARCHIVE_RESTORE: 'REQUIRED',
      ACTIVITY_TRACKING: 'REQUIRED',
      FAVORITES: 'REQUIRED',
      RECENTLY_VIEWED: 'REQUIRED',
      SEARCH_INDEX: 'REQUIRED',
      INTELLIGENCE_INSIGHTS: 'OPTIONAL',
      AUTOMATION_ACTIONS: 'OPTIONAL',
      SYNC_RESILIENCE: 'REQUIRED',
      AI_CONTEXT: 'REQUIRED',
      DEEP_LINKING: 'REQUIRED'
    }
  },
  Business: {
    domain: 'Business',
    primaryModel: 'BusinessProject',
    capabilities: {
      CRUD: 'REQUIRED',
      WORKSPACE_ISOLATION: 'REQUIRED',
      SOFT_DELETE: 'REQUIRED',
      ARCHIVE_RESTORE: 'REQUIRED',
      ACTIVITY_TRACKING: 'REQUIRED',
      FAVORITES: 'REQUIRED',
      RECENTLY_VIEWED: 'REQUIRED',
      SEARCH_INDEX: 'REQUIRED',
      INTELLIGENCE_INSIGHTS: 'REQUIRED',
      AUTOMATION_ACTIONS: 'REQUIRED',
      SYNC_RESILIENCE: 'REQUIRED',
      AI_CONTEXT: 'REQUIRED',
      DEEP_LINKING: 'REQUIRED'
    }
  },
  Documents: {
    domain: 'Documents',
    primaryModel: 'Document',
    capabilities: {
      CRUD: 'REQUIRED',
      WORKSPACE_ISOLATION: 'REQUIRED',
      SOFT_DELETE: 'REQUIRED',
      ARCHIVE_RESTORE: 'REQUIRED',
      ACTIVITY_TRACKING: 'REQUIRED',
      FAVORITES: 'REQUIRED',
      RECENTLY_VIEWED: 'REQUIRED',
      SEARCH_INDEX: 'REQUIRED',
      INTELLIGENCE_INSIGHTS: 'OPTIONAL',
      AUTOMATION_ACTIONS: 'OPTIONAL',
      SYNC_RESILIENCE: 'REQUIRED',
      AI_CONTEXT: 'REQUIRED',
      DEEP_LINKING: 'REQUIRED'
    }
  },
  Productivity: {
    domain: 'Productivity',
    primaryModel: 'Task',
    capabilities: {
      CRUD: 'REQUIRED',
      WORKSPACE_ISOLATION: 'REQUIRED',
      SOFT_DELETE: 'REQUIRED',
      ARCHIVE_RESTORE: 'REQUIRED',
      ACTIVITY_TRACKING: 'REQUIRED',
      FAVORITES: 'REQUIRED',
      RECENTLY_VIEWED: 'REQUIRED',
      SEARCH_INDEX: 'REQUIRED',
      INTELLIGENCE_INSIGHTS: 'REQUIRED',
      AUTOMATION_ACTIONS: 'REQUIRED',
      SYNC_RESILIENCE: 'REQUIRED',
      AI_CONTEXT: 'REQUIRED',
      DEEP_LINKING: 'REQUIRED'
    }
  },
  Workflows: {
    domain: 'Workflows',
    primaryModel: 'Workflow',
    capabilities: {
      CRUD: 'REQUIRED',
      WORKSPACE_ISOLATION: 'REQUIRED',
      SOFT_DELETE: 'REQUIRED',
      ARCHIVE_RESTORE: 'OPTIONAL',
      ACTIVITY_TRACKING: 'REQUIRED',
      FAVORITES: 'OPTIONAL',
      RECENTLY_VIEWED: 'REQUIRED',
      SEARCH_INDEX: 'REQUIRED',
      INTELLIGENCE_INSIGHTS: 'REQUIRED',
      AUTOMATION_ACTIONS: 'REQUIRED',
      SYNC_RESILIENCE: 'REQUIRED',
      AI_CONTEXT: 'REQUIRED',
      DEEP_LINKING: 'REQUIRED'
    }
  }
};

export class DomainIntegrationValidator {
  static getContract(domain: string): DomainContractDefinition | undefined {
    return DOMAIN_CONTRACTS[domain];
  }

  static getAllContracts(): DomainContractDefinition[] {
    return Object.values(DOMAIN_CONTRACTS);
  }

  static validateCompliance(domain: string, capabilitiesImplemented: DomainCapability[]): {
    compliant: boolean;
    missingRequired: DomainCapability[];
  } {
    const contract = this.getContract(domain);
    if (!contract) {
      return { compliant: false, missingRequired: [] };
    }

    const missingRequired: DomainCapability[] = [];
    const implementedSet = new Set(capabilitiesImplemented);

    for (const [cap, req] of Object.entries(contract.capabilities)) {
      if (req === 'REQUIRED' && !implementedSet.has(cap as DomainCapability)) {
        missingRequired.push(cap as DomainCapability);
      }
    }

    return {
      compliant: missingRequired.length === 0,
      missingRequired
    };
  }
}
