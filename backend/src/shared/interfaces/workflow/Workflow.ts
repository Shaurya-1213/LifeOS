export enum ActionCategory {
  Read = 'Read',
  Write = 'Write',
  Notify = 'Notify',
  Compute = 'Compute',
  External = 'External',
  AI = 'AI',
  Utility = 'Utility'
}

export enum TriggerPriority {
  Critical = 'Critical',
  High = 'High',
  Normal = 'Normal',
  Low = 'Low',
  Background = 'Background'
}

export interface ExecutionPolicy {
  continueOnError: boolean;
  stopOnFailure: boolean;
  retryFailedAction: boolean;
  parallelExecution: boolean;
  timeoutMs: number;
  maxRetries: number;
}

export interface IWorkflowProvider {
  domain: string;
  getActions(): IWorkflowAction[];
  executeAction(actionId: string, context: WorkflowContext): Promise<WorkflowResult>;
  health(): Promise<boolean>;
}

export interface IWorkflowAction {
  id: string;
  name: string;
  description: string;
  category: ActionCategory;
  requiredPermissions: string[];
  parametersSchema: any;
}

export interface WorkflowContext {
  executionId: string;
  workflowId: string;
  triggerPayload: any;
  variables: Record<string, any>;
}

export interface WorkflowResult {
  success: boolean;
  data?: any;
  error?: string;
  executionTimeMs: number;
}

// Struct interfaces for structural placeholders
export interface WorkflowVariable { }
export interface VariableResolver { }

// Control-flow placeholders
export interface ForEach { }
export interface Parallel { }
export interface Switch { }
export interface Wait { }
export interface Delay { }
export interface HumanApproval { }

// Future AI and Architecture Placeholders
export interface MultiStepPlanner { }
export interface AgentCollaboration { }
export interface WorkflowVersioning { }
export interface RollbackStrategy { }
export interface ExternalConnectors { }

export interface WorkflowPlanner { }
export interface WorkflowExplainer { }
export interface WorkflowReviewer { }
