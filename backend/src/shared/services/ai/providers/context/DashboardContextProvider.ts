import { IContextProvider, AIContext } from '../../../../interfaces/ai/AI';
import { DashboardAggregationService } from '../../../dashboard/DashboardAggregationService';

export class DashboardContextProvider implements IContextProvider {
  name = 'Dashboard';
  priority = 100;

  async getContext(userId: string, query?: string): Promise<any> {
    const service = new DashboardAggregationService();
    const data = await service.execute(userId, false);
    return data.summary; // Only pass the lightweight summary to the LLM to save tokens
  }

  async health(): Promise<boolean> { return true; }
}
