import { Router } from 'express';
import { categoriesController } from '../controllers/newsController.js';

const router = Router();

router.get('/', categoriesController.getAll);
router.get('/:slug', categoriesController.getBySlug);

export default router;
