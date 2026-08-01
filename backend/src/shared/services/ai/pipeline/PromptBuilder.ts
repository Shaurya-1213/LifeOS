import { AIContext, IAITool, ToolResult } from '../../../interfaces/ai/AI';
import { PromptTemplateRegistry } from '../registries/PromptTemplateRegistry';

export class PromptBuilder {
  static build(prompt: string, context: AIContext, tools: IAITool[], toolResults: ToolResult[]): string {
    const registry = PromptTemplateRegistry.getInstance();
    const defaultTemplate = registry.getTemplate('default');
    
    // Stub: Serialize everything into a massive context string
    let finalPrompt = `System: ${defaultTemplate?.systemInstruction || 'You are LifeOS, a helpful AI assistant.'}\n\n`;
    
    finalPrompt += `User Prompt: ${prompt}\n\n`;
    
    finalPrompt += `Context:\n`;
    finalPrompt += `Graph Nodes: ${JSON.stringify(context.graph)}\n`;
    finalPrompt += `Dashboard Summary: ${JSON.stringify(context.dashboard)}\n\n`;

    finalPrompt += `Tool Results:\n`;
    toolResults.forEach(r => {
      finalPrompt += `[${r.toolName}]: ${JSON.stringify(r.data)}\n`;
    });

    return finalPrompt;
  }
}
