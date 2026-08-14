import { IContextProvider, AIContext } from '../../../../interfaces/ai/AI';
import { ContextEngine } from '../../../graph/ContextEngine';

export class GraphContextProvider implements IContextProvider {
  name = 'Graph';
  priority = 90;

  async getContext(userId: string, query?: string): Promise<any> {
    if (!query) return null; // Requires an explicit entity id context
    const engine = new ContextEngine();
    return await engine.getContext(userId, { originEntityId: query, depth: 1, hydrate: false });
  }

  async health(): Promise<boolean> { return true; }
}
