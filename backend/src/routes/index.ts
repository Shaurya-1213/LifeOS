import { Router } from 'express';
import healthRoutes from './health';
import financeRoutes from '../modules/finance/routes';
import productivityRoutes from '../modules/productivity/routes';
import personalRoutes from '../modules/personal/routes';
import memoriesRoutes from '../modules/memories/routes';
import travelRoutes from '../modules/travel/routes';
import vehicleRoutes from '../modules/vehicle/routes';
import documentsRoutes from '../modules/documents/routes';
import businessRoutes from '../modules/business/routes';
import entertainmentRoutes from '../modules/entertainment/routes';
import foodRoutes from '../modules/food/routes';
import searchRoutes from '../modules/search/routes';
import dashboardRoutes from '../modules/dashboard/routes';
import notificationRoutes from '../modules/notifications/routes';
import graphRoutes from '../modules/graph/routes';
import assistantRoutes from '../modules/assistant/routes';
import workflowRoutes from '../modules/workflows/routes';
import timelineRoutes from '../modules/timeline/routes';
import syncRoutes from '../modules/sync/routes';
import securityRoutes from '../modules/security/routes';
import intelligenceRoutes from '../modules/intelligence/routes';
import personalizationRoutes from '../modules/personalization/routes';
import activityRoutes from '../modules/activity/routes';
import lifecycleRoutes from '../modules/lifecycle/routes';
import favoritesRoutes from '../modules/favorites/routes';
import backupRoutes from '../modules/backup/routes';
import { mockLogin, getMe, register, logout } from '../core/auth/auth.controller';
import { requireAuth } from '../core/auth/auth';
import { getWorkspaces, createWorkspace, updateWorkspace, getWorkspaceMembers } from '../modules/workspaces/workspace.controller';
import { validateRequest } from '../middleware/validate';
import { z } from 'zod';

const router = Router();

router.use('/health', healthRoutes);

const loginSchema = z.object({
  body: z.object({
    email: z.string().email(),
    password: z.string().min(6),
  }),
});

router.use('/finance', financeRoutes);
router.use('/productivity', productivityRoutes);
router.use('/personal', personalRoutes);
router.use('/memories', memoriesRoutes);
router.use('/travel', travelRoutes);
router.use('/vehicle', vehicleRoutes);
router.use('/search', searchRoutes);
router.use('/dashboard', dashboardRoutes);
router.use('/notifications', notificationRoutes);
router.use('/graph', graphRoutes);
router.use('/assistant', assistantRoutes);
router.use('/workflows', workflowRoutes);
router.use('/timeline', timelineRoutes);
router.use('/sync', syncRoutes);
router.use('/documents', documentsRoutes);
router.use('/business', businessRoutes);
router.use('/entertainment', entertainmentRoutes);
router.use('/food', foodRoutes);
router.use('/security', securityRoutes);
router.use('/intelligence', intelligenceRoutes);
router.use('/personalization', personalizationRoutes);
router.use('/activity', activityRoutes);
router.use('/lifecycle', lifecycleRoutes);
router.use('/favorites', favoritesRoutes);
router.use('/admin/backup', backupRoutes);
router.use('/backup', backupRoutes);
router.post('/auth/login', validateRequest(loginSchema), mockLogin);
router.post('/auth/register', register);
router.post('/auth/logout', logout);
router.get('/auth/me', requireAuth, getMe);
router.get('/workspaces', requireAuth, getWorkspaces);
router.post('/workspaces', requireAuth, createWorkspace);
router.get('/workspaces/:id/members', requireAuth, getWorkspaceMembers);
router.patch('/workspaces/:id', requireAuth, updateWorkspace);

export default router;
