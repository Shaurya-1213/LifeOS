export interface ILLMProvider {
  name: string;
  generateResponse(prompt: string, context: AIContext, tools: IAITool[]): Promise<AIResponse>;
  streamResponse?(prompt: string, context: AIContext, tools: IAITool[]): AsyncIterable<StreamingResponse>;
  health(): Promise<boolean>;
}

export interface IAITool {
  name: string;
  description: string;
  parametersSchema: any;
  permissions: 'read' | 'write' | 'none';
  execute(args: any, context?: any): Promise<ToolResult>;
}

export interface IContextProvider {
  name: string;
  priority: number;
  getContext(userId: string, query?: string): Promise<any>;
  health(): Promise<boolean>;
}

export interface AIContext {
  conversation: any;
  graph: any;
  dashboard: any;
  timeline: any;
  notifications: any;
  search: any;
  explicitEntities: any;
  activity?: any;
  favorites?: any;
  intelligence?: any;
  personalization?: any;
  personalState?: any;
  dailyPlan?: any;
}

export interface ToolResult {
  toolName: string;
  status: 'success' | 'error';
  executionTime: number;
  confidence: number;
  data: any;
  references?: string[];
  errors?: string[];
}

export interface AIResponse {
  text: string;
  contextSources: string[];
  toolsUsed: string[];
  confidence: number;
  reasoningSummary: string;
  suggestedFollowUps: string[];
  providerUsed: string;
}

export interface StreamingResponse {
  chunk: string;
  isComplete: boolean;
  metadata?: any;
}

export interface AssistantSession {
  sessionId: string;
  userId: string;
  activeModel: string;
  contextBudget: number;
  tokenUsage: {
    prompt: number;
    completion: number;
    total: number;
  };
  startedAt: Date;
  lastActiveAt: Date;
}

// Future AI Interfaces
export interface VoiceProvider { }
export interface VisionProvider { }
export interface OCRProvider { }
export interface PlanningProvider { }
export interface AutomationProvider { }
export interface WorkflowProvider { }
export interface IReasoningProvider { }
export interface IConversationContextProvider { }
export interface IPlanningProvider { }
export interface IRecommendationProvider { }
export interface IInsightProvider { }
export interface IPredictionProvider { }
export interface IMemoryContextProvider { }
