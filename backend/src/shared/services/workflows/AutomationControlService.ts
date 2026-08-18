import { LoggerService } from '../../../core/logging/LoggerService';

export type AutomationState = 'ENABLED' | 'PAUSED' | 'DRAINING';

export interface AutomationControlStatus {
  globalState: AutomationState;
  workspaceOverrides: Record<string, AutomationState>;
  inFlightExecutions: number;
}

export class AutomationControlService {
  private static instance: AutomationControlService;
  private logger = LoggerService.getLogger('AutomationControlService');

  private globalState: AutomationState = 'ENABLED';
  private workspaceStates: Map<string, AutomationState> = new Map();
  private inFlightCount = 0;

  static getInstance(): AutomationControlService {
    if (!this.instance) {
      this.instance = new AutomationControlService();
    }
    return this.instance;
  }

  getGlobalState(): AutomationState {
    return this.globalState;
  }

  getEffectiveState(workspaceId?: string): AutomationState {
    if (workspaceId && this.workspaceStates.has(workspaceId)) {
      return this.workspaceStates.get(workspaceId)!;
    }
    return this.globalState;
  }

  setGlobalState(state: AutomationState): void {
    const prev = this.globalState;
    this.globalState = state;
    this.logger.warn('AUTOMATION_GLOBAL_STATE_CHANGED', `Global automation state transitioned from ${prev} to ${state}`, {
      data: { previousState: prev, newState: state }
    });
  }

  setWorkspaceState(workspaceId: string, state: AutomationState): void {
    const prev = this.workspaceStates.get(workspaceId) || this.globalState;
    this.workspaceStates.set(workspaceId, state);
    this.logger.warn('AUTOMATION_WORKSPACE_STATE_CHANGED', `Workspace '${workspaceId}' automation state set to ${state}`, {
      workspaceId,
      data: { previousState: prev, newState: state }
    });
  }

  clearWorkspaceOverride(workspaceId: string): void {
    this.workspaceStates.delete(workspaceId);
  }

  canAcceptNewExecution(workspaceId?: string): { allowed: boolean; reason?: string } {
    const state = this.getEffectiveState(workspaceId);
    if (state === 'PAUSED') {
      return { allowed: false, reason: 'Automation execution is currently paused' };
    }
    if (state === 'DRAINING') {
      return { allowed: false, reason: 'Automation is draining in preparation for maintenance/deployment' };
    }
    return { allowed: true };
  }

  trackExecutionStart(): void {
    this.inFlightCount++;
  }

  trackExecutionEnd(): void {
    this.inFlightCount = Math.max(0, this.inFlightCount - 1);
  }

  getStatus(): AutomationControlStatus {
    const overrides: Record<string, AutomationState> = {};
    for (const [ws, st] of this.workspaceStates.entries()) {
      overrides[ws] = st;
    }
    return {
      globalState: this.globalState,
      workspaceOverrides: overrides,
      inFlightExecutions: this.inFlightCount
    };
  }

  reset(): void {
    this.globalState = 'ENABLED';
    this.workspaceStates.clear();
    this.inFlightCount = 0;
  }
}
