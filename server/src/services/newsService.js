import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const dataPath = path.join(__dirname, '../../data/db.json');

// Read database
const readDB = () => {
    const data = fs.readFileSync(dataPath, 'utf8');
    return JSON.parse(data);
};

// Write database
const writeDB = (data) => {
    fs.writeFileSync(dataPath, JSON.stringify(data, null, 2));
};

// News Service
export const newsService = {
    // Get all news with optional filters
    getAll: ({ category, search, page = 1, limit = 10 } = {}) => {
        const db = readDB();
        let news = [...db.news];

        // Filter by category
        if (category && category !== 'all') {
            news = news.filter(n =>
                n.category.toLowerCase() === category.toLowerCase()
            );
        }

        // Search filter
        if (search) {
            const query = search.toLowerCase();
            news = news.filter(n =>
                n.title.toLowerCase().includes(query) ||
                n.excerpt.toLowerCase().includes(query) ||
                n.tags.some(tag => tag.toLowerCase().includes(query))
            );
        }

        // Sort by date (newest first)
        news.sort((a, b) => new Date(b.publishedAt) - new Date(a.publishedAt));

        // Pagination
        const total = news.length;
        const totalPages = Math.ceil(total / limit);
        const offset = (page - 1) * limit;
        const paginatedNews = news.slice(offset, offset + limit);

        return {
            data: paginatedNews,
            pagination: {
                page: parseInt(page),
                limit: parseInt(limit),
                total,
                totalPages,
                hasNext: page < totalPages,
                hasPrev: page > 1
            }
        };
    },

    // Get single news by ID
    getById: (id) => {
        const db = readDB();
        const news = db.news.find(n => n.id === parseInt(id));

        if (news) {
            // Increment views
            news.views = (news.views || 0) + 1;
            writeDB(db);
        }

        return news;
    },

    // Get by slug
    getBySlug: (slug) => {
        const db = readDB();
        return db.news.find(n => n.slug === slug);
    },

    // Get featured news
    getFeatured: () => {
        const db = readDB();
        return db.news.find(n => n.featured) || db.news[0];
    },

    // Get trending news
    getTrending: (limit = 5) => {
        const db = readDB();
        return db.news
            .filter(n => n.trending)
            .sort((a, b) => b.views - a.views)
            .slice(0, limit);
    },

    // Get related news
    getRelated: (id, limit = 3) => {
        const db = readDB();
        const current = db.news.find(n => n.id === parseInt(id));

        if (!current) return [];

        return db.news
            .filter(n => n.id !== parseInt(id) && n.category === current.category)
            .slice(0, limit);
    },

    // Create news
    create: (newsData) => {
        const db = readDB();
        const newId = Math.max(...db.news.map(n => n.id)) + 1;

        const newNews = {
            id: newId,
            ...newsData,
            publishedAt: new Date().toISOString(),
            views: 0,
            featured: false,
            trending: false
        };

        db.news.unshift(newNews);
        writeDB(db);

        return newNews;
    },

    // Update news
    update: (id, updates) => {
        const db = readDB();
        const index = db.news.findIndex(n => n.id === parseInt(id));

        if (index === -1) return null;

        db.news[index] = { ...db.news[index], ...updates };
        writeDB(db);

        return db.news[index];
    },

    // Delete news
    delete: (id) => {
        const db = readDB();
        const index = db.news.findIndex(n => n.id === parseInt(id));

        if (index === -1) return false;

        db.news.splice(index, 1);
        writeDB(db);

        return true;
    }
};

// Categories Service
export const categoriesService = {
    getAll: () => {
        const db = readDB();
        return db.categories;
    },

    getBySlug: (slug) => {
        const db = readDB();
        return db.categories.find(c => c.slug === slug);
    }
};

// Breaking News Service
export const breakingService = {
    getAll: () => {
        const db = readDB();
        return db.breakingNews;
    }
};

// Market Data Service
export const marketService = {
    getAll: () => {
        const db = readDB();
        return db.marketData;
    },

    getBySymbol: (symbol) => {
        const db = readDB();
        return db.marketData.find(m => m.symbol === symbol.toUpperCase());
    }
};
