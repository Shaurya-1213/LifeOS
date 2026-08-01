import { Router } from 'express';
import { chat, getConversations } from './controllers/assistant.controller';
import { requireAuth } from '../../middlewares/requireAuth';

const router = Router();

router.use(requireAuth);

router.post('/chat', chat);
router.get('/conversations', getConversations);

export default router;
