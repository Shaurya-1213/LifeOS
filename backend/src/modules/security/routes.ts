import { Router } from 'express';
import { requireAuthorization, requireAuth } from '../../core/auth/auth';
import { securityRateLimiter } from '../../middleware/rateLimiter';
import { getHealth, getPolicies, updatePolicies } from './controllers/security.controller';
import { getSessions, revokeSession, revokeAllSessions } from './controllers/session.controller';
import { getAuditLogs, getSecurityAuditEvents, recordSecurityAuditEvent } from './controllers/audit.controller';
import { getMyPermissions, getMyRoles, getAllSystemPermissions } from './controllers/permission.controller';
import { getApiKeys, createApiKey, revokeApiKey } from './controllers/apiKey.controller';

const router = Router();

// Apply security rate limiter to all routes here
router.use(securityRateLimiter);

// Health
router.get('/health', requireAuthorization('SECURITY', 'READ'), getHealth);

// Sessions
router.get('/sessions', requireAuthorization('SECURITY', 'READ'), getSessions);
router.delete('/sessions/:id', requireAuthorization('SECURITY', 'MANAGE'), revokeSession);
router.post('/sessions/revoke-all', requireAuthorization('SECURITY', 'MANAGE'), revokeAllSessions);

// Audit
router.get('/audit', requireAuthorization('SECURITY', 'READ'), getAuditLogs);
router.get('/audit-events', requireAuth, getSecurityAuditEvents);
router.post('/audit-events', requireAuth, recordSecurityAuditEvent);

// Permissions & Roles
router.get('/permissions', requireAuthorization('SECURITY', 'READ'), getMyPermissions);
router.get('/permissions/system', requireAuthorization('SECURITY', 'MANAGE'), getAllSystemPermissions);
router.get('/roles', requireAuthorization('SECURITY', 'READ'), getMyRoles);

// API Keys
router.get('/api-keys', requireAuthorization('SECURITY', 'READ'), getApiKeys);
router.post('/api-keys', requireAuthorization('SECURITY', 'MANAGE'), createApiKey);
router.delete('/api-keys/:id', requireAuthorization('SECURITY', 'MANAGE'), revokeApiKey);

// Policies
router.get('/policies', requireAuthorization('SECURITY', 'READ'), getPolicies);
router.patch('/policies', requireAuthorization('SECURITY', 'MANAGE'), updatePolicies);

export default router;
