import { LLMProviderRegistry } from './src/shared/services/ai/registries/LLMProviderRegistry';
import { ToolRegistry } from './src/shared/services/ai/registries/ToolRegistry';
import { ContextProviderRegistry } from './src/shared/services/ai/registries/ContextProviderRegistry';
import { PromptTemplateRegistry } from './src/shared/services/ai/registries/PromptTemplateRegistry';

import { DevelopmentLLMProvider } from './src/shared/services/ai/providers/DevelopmentLLMProvider';
import { SearchTool } from './src/shared/services/ai/tools/SearchTool';
import { DashboardContextProvider } from './src/shared/services/ai/providers/context/DashboardContextProvider';
import { GraphContextProvider } from './src/shared/services/ai/providers/context/GraphContextProvider';

export function initializeAIEngine() {
  const llmRegistry = LLMProviderRegistry.getInstance();
  llmRegistry.register('development', new DevelopmentLLMProvider(), true);

  const toolRegistry = ToolRegistry.getInstance();
  toolRegistry.register(new SearchTool());

  const contextRegistry = ContextProviderRegistry.getInstance();
  contextRegistry.register(new DashboardContextProvider());
  contextRegistry.register(new GraphContextProvider());

  const promptRegistry = PromptTemplateRegistry.getInstance();
  promptRegistry.register({
    id: 'default',
    version: '1.0',
    systemInstruction: 'You are LifeOS, an intelligent, context-aware assistant.',
    template: '{{context}}\n\nUser: {{prompt}}'
  });
}
