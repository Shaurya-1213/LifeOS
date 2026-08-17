import { Router } from 'express';
import { chat, getConversations, getMessages } from './controllers/assistant.controller';
import { requireAuth } from '../../core/auth/auth';

const router = Router();

router.use(requireAuth);

router.post('/chat', chat);
router.get('/conversations', getConversations);
router.get('/conversations/:id/messages', getMessages);

export default router;
