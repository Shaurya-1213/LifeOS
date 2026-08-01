import { Router } from 'express';
import { 
  globalSearch, 
  getDiagnostics, 
  saveSearch, 
  getSavedSearches, 
  logAnalytics, 
  updatePreferences 
} from './controllers/search.controller';
import { requireAuth } from '../../middlewares/requireAuth';

const router = Router();

router.use(requireAuth);

router.get('/', globalSearch);
router.get('/diagnostics', getDiagnostics);
router.post('/saved', saveSearch);
router.get('/saved', getSavedSearches);
router.post('/analytics', logAnalytics);
router.post('/preferences', updatePreferences);

export default router;
