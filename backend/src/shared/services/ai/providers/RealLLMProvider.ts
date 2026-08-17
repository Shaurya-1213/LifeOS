import { ILLMProvider, AIResponse, AIContext, IAITool } from '../../../interfaces/ai/AI';
import { env } from '../../../../config/env';

export class RealLLMProvider implements ILLMProvider {
  name = 'real';

  private apiKey: string | undefined;
  private baseUrl: string;
  private model: string;
  private timeoutMs: number;

  constructor(options?: { apiKey?: string; baseUrl?: string; model?: string; timeoutMs?: number }) {
    this.apiKey = options?.apiKey || env.AI_API_KEY;
    this.baseUrl = options?.baseUrl || env.AI_BASE_URL || 'https://api.openai.com/v1';
    this.model = options?.model || env.AI_MODEL || 'gpt-4o-mini';
    this.timeoutMs = options?.timeoutMs || 30000;
  }

  async generateResponse(prompt: string, context: AIContext, tools: IAITool[]): Promise<AIResponse> {
    if (!this.apiKey) {
      throw new Error('AI_API_KEY is not configured for RealLLMProvider.');
    }

    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), this.timeoutMs);

    try {
      const endpoint = `${this.baseUrl.replace(/\/+$/, '')}/chat/completions`;

      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${this.apiKey}`
        },
        body: JSON.stringify({
          model: this.model,
          messages: [
            {
              role: 'system',
              content: `You are LifeOS, an intelligent, privacy-first personal life assistant. You have access to real contextual user data and pre-executed tool results provided in the prompt.
Answer accurately and concisely based strictly on the supplied context and tool results.
Never fabricate data or invent actions that were not executed.
Distinguish verified facts from suggestions.
If data is missing or ambiguous, ask for clarification.`
            },
            {
              role: 'user',
              content: prompt
            }
          ],
          temperature: 0.3,
          max_tokens: 1024
        }),
        signal: controller.signal
      });

      clearTimeout(timer);

      if (!response.ok) {
        const errorText = await response.text().catch(() => '');
        if (response.status === 401) {
          throw new Error('Authentication failed: Invalid AI_API_KEY.');
        }
        if (response.status === 429) {
          throw new Error('AI provider rate limit reached. Please try again shortly.');
        }
        throw new Error(`AI provider returned HTTP ${response.status}: ${errorText.slice(0, 150)}`);
      }

      const data = await response.json();
      const content = data.choices?.[0]?.message?.content || 'No response generated.';

      // Extract context sources from context object
      const contextSources: string[] = [];
      if (context.graph && Object.keys(context.graph).length > 0) contextSources.push('Knowledge Graph');
      if (context.dashboard && Object.keys(context.dashboard).length > 0) contextSources.push('Command Center');
      if (context.timeline && Object.keys(context.timeline).length > 0) contextSources.push('Timeline Engine');
      if (context.notifications && Object.keys(context.notifications).length > 0) contextSources.push('Notifications');
      if (context.search && Object.keys(context.search).length > 0) contextSources.push('Search Engine');

      return {
        text: content,
        contextSources: contextSources.length > 0 ? contextSources : ['Context Engine'],
        toolsUsed: tools.map(t => t.name),
        confidence: 0.95,
        reasoningSummary: `Synthesized response using ${this.model} with ${tools.length} active domain tools.`,
        suggestedFollowUps: this.extractFollowUps(content),
        providerUsed: `RealLLM (${this.model})`
      };
    } catch (err: any) {
      clearTimeout(timer);
      if (err.name === 'AbortError') {
        throw new Error('AI service request timed out after 30 seconds.');
      }
      throw err;
    }
  }

  async health(): Promise<boolean> {
    return Boolean(this.apiKey);
  }

  private extractFollowUps(content: string): string[] {
    // Generate context-relevant follow-up chips or default generic ones
    return [
      'Show me more details',
      'What else should I know?',
      'How does this affect my schedule?'
    ];
  }
}
