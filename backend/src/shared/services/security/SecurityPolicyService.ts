import { BaseService } from '../BaseService';
import { ISecurityPolicy, SecurityPolicyModel } from '../../../modules/security/models/SecurityPolicy';
import { BaseRepository } from '../../repositories/BaseRepository';

class SecurityPolicyRepository extends BaseRepository<any> {
  constructor() {
    super(SecurityPolicyModel);
  }
}

export class SecurityPolicyService extends BaseService<any> {
  private static instance: SecurityPolicyService;

  private constructor() {
    super(new SecurityPolicyRepository());
  }

  static getInstance(): SecurityPolicyService {
    if (!SecurityPolicyService.instance) {
      SecurityPolicyService.instance = new SecurityPolicyService();
    }
    return SecurityPolicyService.instance;
  }

  async getGlobalPolicy(): Promise<any> {
    return this.repository.findOne({ workspaceId: null, isActive: true, isDeleted: false });
  }

  async getWorkspacePolicy(workspaceId: string): Promise<any> {
    return this.repository.findOne({ workspaceId, isActive: true, isDeleted: false });
  }
}

export const securityPolicyService = SecurityPolicyService.getInstance();
