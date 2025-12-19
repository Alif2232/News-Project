import {
    newsService,
    categoriesService,
    breakingService,
    marketService
} from '../services/newsService.js';

// News Controllers
export const newsController = {
    // GET /api/news
    getAll: (req, res) => {
        try {
            const { category, search, page, limit } = req.query;
            const result = newsService.getAll({ category, search, page, limit });

            res.json({
                success: true,
                ...result
            });
        } catch (error) {
            res.status(500).json({
                success: false,
                message: error.message
            });
        }
    },

    // GET /api/news/featured
    getFeatured: (req, res) => {
        try {
            const news = newsService.getFeatured();
            res.json({ success: true, data: news });
        } catch (error) {
            res.status(500).json({
                success: false,
                message: error.message
            });
        }
    },

    // GET /api/news/trending
    getTrending: (req, res) => {
        try {
            const limit = req.query.limit || 5;
            const news = newsService.getTrending(parseInt(limit));
            res.json({ success: true, data: news });
        } catch (error) {
            res.status(500).json({
                success: false,
                message: error.message
            });
        }
    },

    // GET /api/news/:id
    getById: (req, res) => {
        try {
            const news = newsService.getById(req.params.id);

            if (!news) {
                return res.status(404).json({
                    success: false,
                    message: 'News not found'
                });
            }

            res.json({ success: true, data: news });
        } catch (error) {
            res.status(500).json({
                success: false,
                message: error.message
            });
        }
    },

    // GET /api/news/:id/related
    getRelated: (req, res) => {
        try {
            const limit = req.query.limit || 3;
            const news = newsService.getRelated(req.params.id, parseInt(limit));
            res.json({ success: true, data: news });
        } catch (error) {
            res.status(500).json({
                success: false,
                message: error.message
            });
        }
    },

    // POST /api/news
    create: (req, res) => {
        try {
            const news = newsService.create(req.body);
            res.status(201).json({ success: true, data: news });
        } catch (error) {
            res.status(500).json({
                success: false,
                message: error.message
            });
        }
    },

    // PUT /api/news/:id
    update: (req, res) => {
        try {
            const news = newsService.update(req.params.id, req.body);

            if (!news) {
                return res.status(404).json({
                    success: false,
                    message: 'News not found'
                });
            }

            res.json({ success: true, data: news });
        } catch (error) {
            res.status(500).json({
                success: false,
                message: error.message
            });
        }
    },

    // DELETE /api/news/:id
    delete: (req, res) => {
        try {
            const deleted = newsService.delete(req.params.id);

            if (!deleted) {
                return res.status(404).json({
                    success: false,
                    message: 'News not found'
                });
            }

            res.json({ success: true, message: 'News deleted successfully' });
        } catch (error) {
            res.status(500).json({
                success: false,
                message: error.message
            });
        }
    }
};

// Categories Controller
export const categoriesController = {
    // GET /api/categories
    getAll: (req, res) => {
        try {
            const categories = categoriesService.getAll();
            res.json({ success: true, data: categories });
        } catch (error) {
            res.status(500).json({
                success: false,
                message: error.message
            });
        }
    },

    // GET /api/categories/:slug
    getBySlug: (req, res) => {
        try {
            const category = categoriesService.getBySlug(req.params.slug);

            if (!category) {
                return res.status(404).json({
                    success: false,
                    message: 'Category not found'
                });
            }

            res.json({ success: true, data: category });
        } catch (error) {
            res.status(500).json({
                success: false,
                message: error.message
            });
        }
    }
};

// Breaking News Controller
export const breakingController = {
    // GET /api/breaking
    getAll: (req, res) => {
        try {
            const breaking = breakingService.getAll();
            res.json({ success: true, data: breaking });
        } catch (error) {
            res.status(500).json({
                success: false,
                message: error.message
            });
        }
    }
};

// Market Controller
export const marketController = {
    // GET /api/market
    getAll: (req, res) => {
        try {
            const market = marketService.getAll();
            res.json({ success: true, data: market });
        } catch (error) {
            res.status(500).json({
                success: false,
                message: error.message
            });
        }
    },

    // GET /api/market/:symbol
    getBySymbol: (req, res) => {
        try {
            const data = marketService.getBySymbol(req.params.symbol);

            if (!data) {
                return res.status(404).json({
                    success: false,
                    message: 'Symbol not found'
                });
            }

            res.json({ success: true, data });
        } catch (error) {
            res.status(500).json({
                success: false,
                message: error.message
            });
        }
    }
};
