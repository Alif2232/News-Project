import { Router } from 'express';
import { marketController } from '../controllers/newsController.js';

const router = Router();

router.get('/', marketController.getAll);
router.get('/:symbol', marketController.getBySymbol);

export default router;
