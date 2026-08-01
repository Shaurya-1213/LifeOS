import { IntentAnalyzer } from './pipeline/IntentAnalyzer';
import { ContextBuilder } from './pipeline/ContextBuilder';
import { ToolPlanner } from './pipeline/ToolPlanner';
import { ToolExecutor } from './pipeline/ToolExecutor';
import { PromptBuilder } from './pipeline/PromptBuilder';
import { ResponseFormatter } from './pipeline/ResponseFormatter';
import { LLMProviderRegistry } from './registries/LLMProviderRegistry';
import { EventBus } from '../EventBus';
import { AIResponse } from '../../interfaces/ai/AI';

export class AIOrchestrator {
  static async processRequest(userId: string, prompt: string): Promise<AIResponse> {
    EventBus.getInstance().publish('AI:ConversationStarted', { userId, promptLength: prompt.length });

    // 1. Intent Analysis
    const intentDomains = IntentAnalyzer.analyze(prompt);

    // 2. Context Building (From Search, Graph, Timeline, etc)
    const context = await ContextBuilder.build(userId, intentDomains);
    EventBus.getInstance().publish('AI:ContextBuilt', { userId, domains: intentDomains });

    // 3. Tool Planning
    const plannedTools = ToolPlanner.plan(prompt, intentDomains);

    // 4. Tool Execution (No LLM required yet, deterministic pre-fetching)
    // Stub: empty args map for now
    const toolResults = await ToolExecutor.executeMany(plannedTools, {});
    toolResults.forEach(r => EventBus.getInstance().publish('AI:ToolExecuted', { toolName: r.toolName, status: r.status }));

    // 5. Prompt Generation
    const finalPrompt = PromptBuilder.build(prompt, context, plannedTools, toolResults);

    // 6. LLM Invocation
    const llmRegistry = LLMProviderRegistry.getInstance();
    const activeProvider = llmRegistry.getProvider(); // Defaults to DevelopmentLLMProvider
    
    if (!activeProvider) throw new Error('No active LLM provider found');

    const rawResponse = await activeProvider.generateResponse(finalPrompt, context, plannedTools);

    // 7. Response Formatting
    const finalResponse = ResponseFormatter.format(rawResponse, toolResults);

    EventBus.getInstance().publish('AI:ResponseGenerated', { userId, provider: activeProvider.name });
    
    return finalResponse;
  }
}
