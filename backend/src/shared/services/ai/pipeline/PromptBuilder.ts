import { AIContext, IAITool, ToolResult } from '../../../interfaces/ai/AI';
import { PromptTemplateRegistry } from '../registries/PromptTemplateRegistry';

export class PromptBuilder {
  static build(prompt: string, context: AIContext, tools: IAITool[], toolResults: ToolResult[]): string {
    const registry = PromptTemplateRegistry.getInstance();
    const defaultTemplate = registry.getTemplate('default');
    
    const systemInstruction = defaultTemplate?.systemInstruction || `
[LifeOS Core Guidelines]
- You are LifeOS, a personal productivity and life management assistant.
- You operate strictly with the user's authentic contextual data and pre-executed tool results provided below.
- Never invent or hallucinate user data (e.g. mock trips, fake finances, invented documents).
- Never claim an action was executed unless a tool result explicitly confirms it.
- Clearly distinguish verified factual data from subjective suggestions or recommendations.
- Respect user privacy: never expose internal database IDs, technical stack traces, or raw token data.
- If data is absent or insufficient to answer the user's prompt, state it clearly and suggest how the user can add or find it in LifeOS.
- Keep responses friendly, actionable, and structured.
`.trim();

    let finalPrompt = `### System Instructions:\n${systemInstruction}\n\n`;

    // Helper for safe bounded serialization
    const safeSerialize = (data: any, maxLen = 1500) => {
      const str = JSON.stringify(data);
      if (str.length > maxLen) {
        return str.substring(0, maxLen) + '...[truncated]';
      }
      return str;
    };

    // Context section
    if (context.personalState && Object.keys(context.personalState).length > 0) {
      finalPrompt += `- Derived Personal State: ${safeSerialize(context.personalState)}\n`;
    }
    if (context.dailyPlan && Object.keys(context.dailyPlan).length > 0) {
      finalPrompt += `- Today's Daily Operating Plan: ${safeSerialize(context.dailyPlan)}\n`;
    }
    if (context.dashboard && Object.keys(context.dashboard).length > 0) {
      finalPrompt += `- Dashboard / Command Center: ${safeSerialize(context.dashboard)}\n`;
    }
    if (context.graph && Object.keys(context.graph).length > 0) {
      finalPrompt += `- Connected Knowledge Graph: ${safeSerialize(context.graph)}\n`;
    }
    if (context.timeline && Object.keys(context.timeline).length > 0) {
      finalPrompt += `- Timeline Activity: ${safeSerialize(context.timeline)}\n`;
    }
    if (context.notifications && Object.keys(context.notifications).length > 0) {
      finalPrompt += `- Notifications: ${safeSerialize(context.notifications)}\n`;
    }
    if (context.activity && (Array.isArray(context.activity) ? context.activity.length > 0 : Object.keys(context.activity).length > 0)) {
      finalPrompt += `- Recent Activity History: ${safeSerialize(context.activity)}\n`;
    }
    if (context.intelligence && (context.intelligence.insights?.length > 0 || context.intelligence.recommendations?.length > 0)) {
      finalPrompt += `- Active Insights & Recommendations: ${safeSerialize(context.intelligence)}\n`;
    }
    if (context.personalization?.topInterests?.length > 0) {
      finalPrompt += `- User Domain Preferences: ${safeSerialize(context.personalization.topInterests)}\n`;
    }
    if (context.favorites && context.favorites.length > 0) {
      finalPrompt += `- Pinned Favorites: ${safeSerialize(context.favorites)}\n`;
    }
    if (context.explicitEntities && Object.keys(context.explicitEntities).length > 0) {
      finalPrompt += `- Focused Entities: ${safeSerialize(context.explicitEntities)}\n`;
    }
    finalPrompt += `\n`;

    // Tools execution results section
    if (toolResults.length > 0) {
      finalPrompt += `### Tool Results:\n`;
      toolResults.forEach(r => {
        if (r.status === 'success' && r.data) {
          finalPrompt += `[${r.toolName}]: ${safeSerialize(r.data, 1000)}\n`;
        } else if (r.status === 'error') {
          finalPrompt += `[${r.toolName}]: Execution error: ${r.errors?.join(', ') || 'Failed'}\n`;
        }
      });
      finalPrompt += `\n`;
    }

    // Available tools section
    if (tools.length > 0) {
      finalPrompt += `### Active Domain Tools Available:\n`;
      tools.forEach(t => {
        finalPrompt += `- ${t.name}: ${t.description}\n`;
      });
      finalPrompt += `\n`;
    }

    // User prompt
    finalPrompt += `### User Request:\n${prompt}\n\n`;
    finalPrompt += `### Assistant Response:`;

    return finalPrompt;
  }
}
