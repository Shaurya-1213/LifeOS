import { Router } from 'express';
import { requireAuth } from '../../core/auth/auth';
import { FavoriteController } from './controllers/favorite.controller';

const router = Router();
const favoriteController = new FavoriteController();

router.use(requireAuth);

router.get('/', favoriteController.getFavorites);
router.post('/toggle', favoriteController.toggleFavorite);
router.delete('/:id', favoriteController.removeFavorite);

export default router;
