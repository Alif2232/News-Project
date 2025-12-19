import { Router } from 'express';
import { breakingController } from '../controllers/newsController.js';

const router = Router();

router.get('/', breakingController.getAll);

export default router;
