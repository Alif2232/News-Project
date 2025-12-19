import { create } from 'zustand';
import { newsApi, breakingApi, marketApi, categoriesApi } from '../api/newsApi';

export const useNewsStore = create((set, get) => ({
    // State
    news: [],
    breakingNews: [],
    marketData: [],
    categories: ['All'],
    selectedCategory: 'All',
    searchQuery: '',
    isLoading: false,
    error: null,
    pagination: {
        page: 1,
        limit: 6,
        total: 0,
        totalPages: 0,
        hasNext: false
    },

    // Actions
    setSelectedCategory: (category) => {
        set({ selectedCategory: category, pagination: { ...get().pagination, page: 1 } });
        get().fetchNews();
    },

    setSearchQuery: (query) => {
        set({ searchQuery: query });
    },

    // Fetch news from API
    fetchNews: async () => {
        const { selectedCategory, searchQuery, pagination } = get();
        set({ isLoading: true, error: null });

        try {
            const params = {
                page: pagination.page,
                limit: pagination.limit
            };

            if (selectedCategory !== 'All') {
                params.category = selectedCategory;
            }

            if (searchQuery) {
                params.search = searchQuery;
            }

            const response = await newsApi.getAll(params);

            set({
                news: response.data,
                pagination: response.pagination,
                isLoading: false
            });
        } catch (error) {
            set({ error: error.message, isLoading: false });
        }
    },

    // Load more news
    loadMore: async () => {
        const { pagination, news, selectedCategory, searchQuery } = get();

        if (!pagination.hasNext) return;

        set({ isLoading: true });

        try {
            const params = {
                page: pagination.page + 1,
                limit: pagination.limit
            };

            if (selectedCategory !== 'All') {
                params.category = selectedCategory;
            }

            if (searchQuery) {
                params.search = searchQuery;
            }

            const response = await newsApi.getAll(params);

            set({
                news: [...news, ...response.data],
                pagination: response.pagination,
                isLoading: false
            });
        } catch (error) {
            set({ error: error.message, isLoading: false });
        }
    },

    // Fetch breaking news
    fetchBreakingNews: async () => {
        try {
            const data = await breakingApi.getAll();
            set({ breakingNews: data });
        } catch (error) {
            console.error('Failed to fetch breaking news:', error);
        }
    },

    // Fetch market data
    fetchMarketData: async () => {
        try {
            const data = await marketApi.getAll();
            set({ marketData: data });
        } catch (error) {
            console.error('Failed to fetch market data:', error);
        }
    },

    // Fetch categories
    fetchCategories: async () => {
        try {
            const data = await categoriesApi.getAll();
            const categoryNames = ['All', ...data.map(c => c.name)];
            set({ categories: categoryNames });
        } catch (error) {
            console.error('Failed to fetch categories:', error);
        }
    },

    // Initialize all data
    initializeData: async () => {
        const { fetchNews, fetchBreakingNews, fetchMarketData, fetchCategories } = get();

        await Promise.all([
            fetchNews(),
            fetchBreakingNews(),
            fetchMarketData(),
            fetchCategories()
        ]);
    },

    // Get news by ID
    getNewsById: async (id) => {
        try {
            const news = await newsApi.getById(id);
            return news;
        } catch (error) {
            console.error('Failed to fetch news:', error);
            return null;
        }
    },

    // Get featured news
    getFeaturedNews: async () => {
        try {
            const news = await newsApi.getFeatured();
            return news;
        } catch (error) {
            console.error('Failed to fetch featured news:', error);
            return null;
        }
    },

    // Get trending news
    getTrendingNews: async () => {
        try {
            const news = await newsApi.getTrending(5);
            return news;
        } catch (error) {
            console.error('Failed to fetch trending news:', error);
            return [];
        }
    }
}));
