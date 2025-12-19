import { Router } from 'express';
import newsRoutes from './newsRoutes.js';
import categoriesRoutes from './categoriesRoutes.js';
import breakingRoutes from './breakingRoutes.js';
import marketRoutes from './marketRoutes.js';

const router = Router();

// API Routes
router.use('/news', newsRoutes);
router.use('/categories', categoriesRoutes);
router.use('/breaking', breakingRoutes);
router.use('/market', marketRoutes);

// Health check
router.get('/health', (req, res) => {
    res.json({
        success: true,
        message: 'NewsHub API is running',
        timestamp: new Date().toISOString()
    });
});

export default router;
