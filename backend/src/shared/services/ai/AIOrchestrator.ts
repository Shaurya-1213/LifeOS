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
  static async processRequest(
    userId: string,
    prompt: string,
    options?: { workspaceId?: string }
  ): Promise<AIResponse> {
    EventBus.getInstance().publish('AI:ConversationStarted', { userId, promptLength: prompt.length });

    // 1. Intent Analysis
    const intentDomains = IntentAnalyzer.analyze(prompt);

    // 2. Context Building (From Search, Graph, Timeline, Dashboard, etc)
    const context = await ContextBuilder.build(userId, intentDomains, options?.workspaceId);
    EventBus.getInstance().publish('AI:ContextBuilt', { userId, domains: intentDomains, workspaceId: options?.workspaceId });

    // 3. Tool Planning
    const plannedTools = ToolPlanner.plan(prompt, intentDomains);

    // 4. Tool Execution (Secure pre-fetching from domain query services)
    const toolResults = await ToolExecutor.executePlanned(plannedTools, {
      userId,
      workspaceId: options?.workspaceId
    });
    toolResults.forEach(r =>
      EventBus.getInstance().publish('AI:ToolExecuted', { toolName: r.toolName, status: r.status })
    );

    const activeTools = plannedTools.map(p => p.tool);

    // 5. Prompt Generation
    const finalPrompt = PromptBuilder.build(prompt, context, activeTools, toolResults);

    // 6. LLM Invocation
    const llmRegistry = LLMProviderRegistry.getInstance();
    const activeProvider = llmRegistry.getProvider();

    if (!activeProvider) {
      throw new Error('No active LLM provider found');
    }

    let rawResponse: AIResponse;
    try {
      rawResponse = await activeProvider.generateResponse(finalPrompt, context, activeTools);
    } catch (error: any) {
      console.error('[AIOrchestrator] Provider execution error:', error.message);
      
      // Graceful fallback response for network / rate-limit / provider errors
      rawResponse = {
        text: `I encountered an issue connecting to the AI provider (${error.message || 'Service unavailable'}). Your life data is secure; please try again shortly.`,
        contextSources: ['Context Engine'],
        toolsUsed: activeTools.map(t => t.name),
        confidence: 0.0,
        reasoningSummary: `Failed to complete generation via ${activeProvider.name}: ${error.message}`,
        suggestedFollowUps: ['Try again', 'Check system status'],
        providerUsed: activeProvider.name
      };
    }

    // 7. Response Formatting
    const finalResponse = ResponseFormatter.format(rawResponse, toolResults);

    EventBus.getInstance().publish('AI:ResponseGenerated', { userId, provider: activeProvider.name });

    return finalResponse;
  }
}
