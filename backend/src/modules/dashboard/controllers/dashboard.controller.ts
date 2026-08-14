import { Request, Response } from 'express';
import { DashboardAggregationService } from '../../../shared/services/dashboard/DashboardAggregationService';
import { DashboardPersonalizationService } from '../../../shared/services/personalization/DashboardPersonalizationService';

export const getDashboard = async (req: Request, res: Response) => {
  try {
    const forceRefresh = req.query.forceRefresh === 'true';
    // const userId = req.user.id; // Normally from auth
    const userId = 'user123'; 

    const service = new DashboardAggregationService();
    const dashboardData = await service.execute(userId, forceRefresh);
    dashboardData.widgets = await DashboardPersonalizationService.personalizeWidgets('workspace123', userId, dashboardData.widgets);

    res.status(200).json({
      success: true,
      message: 'Dashboard fetched successfully',
      data: dashboardData
    });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};
