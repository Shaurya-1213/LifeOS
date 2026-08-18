export enum ActionCategory {
  Read = 'Read',
  Write = 'Write',
  Notify = 'Notify',
  Compute = 'Compute',
  External = 'External',
  AI = 'AI',
  Utility = 'Utility'
}

export enum TriggerType {
  MANUAL = 'MANUAL',
  SCHEDULED = 'SCHEDULED',
  EVENT = 'EVENT',
  CONDITION = 'CONDITION',
  INTELLIGENCE = 'INTELLIGENCE'
}

export enum TriggerPriority {
  Critical = 'Critical',
  High = 'High',
  Normal = 'Normal',
  Low = 'Low',
  Background = 'Background'
}

export type ExecutionStatus = 
  | 'QUEUED'
  | 'RUNNING'
  | 'WAITING_CONFIRMATION'
  | 'WAITING_FOR_NETWORK'
  | 'COMPLETED'
  | 'FAILED'
  | 'DEAD_LETTER'
  | 'CANCELLED'
  | 'SKIPPED';

export type ConditionOperator =
  | 'equals'
  | 'notEquals'
  | 'greaterThan'
  | 'lessThan'
  | 'greaterThanOrEqual'
  | 'lessThanOrEqual'
  | 'contains'
  | 'exists'
  | 'in';

export interface ConditionRule {
  field: string;
  operator: ConditionOperator;
  value: any;
}

export interface ConditionGroup {
  logicalOperator?: 'AND' | 'OR' | 'NOT';
  rules: (ConditionRule | ConditionGroup)[];
}

export interface TriggerSchedule {
  cron?: string;
  intervalMinutes?: number;
  time?: string; // e.g. "08:00"
  timezone?: string;
  daysOfWeek?: number[]; // 0=Sun, 1=Mon, ..., 6=Sat
  lastRunAt?: Date;
  nextRunAt?: Date;
}

export interface TriggerConfig {
  type: TriggerType;
  eventName?: string; // e.g. "TripCreated", "VehicleServiceDue", "NotificationCreated", "InsightCreated"
  schedule?: TriggerSchedule;
  conditions?: ConditionRule[] | ConditionGroup;
  enabled: boolean;
}

export interface StepRetryPolicy {
  maxRetries: number;
  backoffMs: number;
  retryOnErrors?: string[];
}

export interface IWorkflowActionConfig {
  id: string;
  stepIndex: number;
  domain: string;
  actionId: string;
  name?: string;
  description?: string;
  parameters: Record<string, any>;
  requiresConfirmation?: boolean;
  confirmationMessage?: string;
  condition?: ConditionRule | ConditionGroup;
  retryPolicy?: StepRetryPolicy;
  isDestructive?: boolean;
  requiresOnline?: boolean;
}

export interface ExecutionPolicy {
  continueOnError?: boolean;
  stopOnFailure?: boolean;
  retryFailedAction?: boolean;
  parallelExecution?: boolean;
  timeoutMs?: number;
  maxRetries?: number;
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
  isDestructive?: boolean;
  requiresConfirmation?: boolean;
  requiresOnline?: boolean;
}

export interface StepExecutionLog {
  stepIndex: number;
  actionId: string;
  domain: string;
  status: 'Success' | 'Error' | 'Skipped' | 'WaitingConfirmation';
  startedAt: Date;
  completedAt?: Date;
  durationMs?: number;
  error?: string;
  result?: any;
}

export interface ConfirmationPayload {
  stepIndex: number;
  actionId: string;
  domain: string;
  description: string;
  parameters: Record<string, any>;
  affectedEntities?: Array<{ entityType: string; entityId: string; title?: string }>;
  requestedAt: Date;
  confirmedAt?: Date;
  confirmedBy?: string;
}

export interface WorkflowContext {
  executionId: string;
  workflowId: string;
  userId: string;
  workspaceId: string;
  triggerPayload: any;
  variables: Record<string, any>;
  entity?: {
    entityType: string;
    entityId: string;
    [key: string]: any;
  };
}

export interface WorkflowResult {
  success: boolean;
  data?: any;
  error?: string;
  executionTimeMs: number;
  requiresConfirmation?: boolean;
  confirmationPayload?: ConfirmationPayload;
  requiresOnline?: boolean;
}
