import { Router } from 'express';
import { newsController } from '../controllers/newsController.js';

const router = Router();

// Public routes
router.get('/', newsController.getAll);
router.get('/featured', newsController.getFeatured);
router.get('/trending', newsController.getTrending);
router.get('/:id', newsController.getById);
router.get('/:id/related', newsController.getRelated);

// Admin routes (would need auth middleware in production)
router.post('/', newsController.create);
router.put('/:id', newsController.update);
router.delete('/:id', newsController.delete);

export default router;
