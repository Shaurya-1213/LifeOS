import { Request, Response } from 'express';
import { DashboardAggregationService } from '../../../shared/services/dashboard/DashboardAggregationService';
import { DashboardPersonalizationService } from '../../../shared/services/personalization/DashboardPersonalizationService';

export const getDashboard = async (req: Request, res: Response) => {
  try {
    const forceRefresh = req.query.forceRefresh === 'true';
    const userId = (req as any).user?.id;
    if (!userId) {
      return res.status(401).json({ success: false, message: 'Authentication required' });
    }

    const workspaceId =
      (req as any).securityContext?.workspaceId ||
      (req as any).user?.workspaceId ||
      (req.headers['x-workspace-id'] as string) ||
      'default';

    const service = new DashboardAggregationService();
    const dashboardData = await service.execute(userId, forceRefresh);
    dashboardData.widgets = await DashboardPersonalizationService.personalizeWidgets(
      workspaceId,
      userId,
      dashboardData.widgets
    );

    res.status(200).json({
      success: true,
      message: 'Dashboard fetched successfully',
      data: dashboardData,
    });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};
