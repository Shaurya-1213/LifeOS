import { SecurityPolicyModel } from '../../../modules/security/models/SecurityPolicy';

export class PolicyEvaluator {
  private static instance: PolicyEvaluator;

  private constructor() {}

  static getInstance(): PolicyEvaluator {
    if (!PolicyEvaluator.instance) {
      PolicyEvaluator.instance = new PolicyEvaluator();
    }
    return PolicyEvaluator.instance;
  }

  async evaluate(context: any): Promise<boolean> {
    // Check if there are active policies that deny the action
    const policies = await SecurityPolicyModel.find({
      $or: [{ workspaceId: context.workspaceId }, { workspaceId: null }],
      isActive: true,
      isDeleted: false
    });

    for (const policy of policies) {
      // Very basic rule evaluation logic
      if (policy.rules?.denyAll) {
        return false;
      }
    }

    return true; // Default to allow, relying on other authorization layers
  }

  async getPolicyRules(workspaceId?: string): Promise<any> {
    const policies = await SecurityPolicyModel.find({
      $or: [{ workspaceId }, { workspaceId: null }],
      isActive: true,
      isDeleted: false
    });

    let mergedRules = {};
    for (const policy of policies) {
      mergedRules = { ...mergedRules, ...(policy.rules || {}) };
    }
    return mergedRules;
  }
}

export const policyEvaluator = PolicyEvaluator.getInstance();
