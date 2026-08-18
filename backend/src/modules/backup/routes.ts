import { Router } from 'express';
import { requireAuth } from '../../core/auth/auth';
import { createBackup, listBackups, getBackup, verifyBackup } from './backup.controller';

const router = Router();

router.use(requireAuth);

router.post('/create', createBackup);
router.get('/list', listBackups);
router.get('/:id', getBackup);
router.post('/:id/verify', verifyBackup);

export default router;
