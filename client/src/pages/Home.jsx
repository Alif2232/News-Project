import { useState, useEffect } from 'react';
import HeroSection from '../components/features/news/HeroSection';
import NewsList from '../components/features/news/NewsList';
import CategoryFilter from '../components/features/news/CategoryFilter';
import TrendingSidebar from '../components/layout/TrendingSidebar';
import { useNewsStore } from '../store/newsStore';

function Home() {
    const { initializeData, setSelectedCategory } = useNewsStore();
    const [featuredArticle, setFeaturedArticle] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const loadData = async () => {
            setLoading(true);
            setSelectedCategory('All');
            await initializeData();

            const { getFeaturedNews } = useNewsStore.getState();
            const featured = await getFeaturedNews();
            setFeaturedArticle(featured);
            setLoading(false);
        };

        loadData();
    }, [initializeData, setSelectedCategory]);

    if (loading) {
        return (
            <div className="container" style={{
                minHeight: '60vh',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
            }}>
                <div className="loading-spinner" style={{
                    width: '50px',
                    height: '50px',
                    border: '4px solid var(--bg-tertiary)',
                    borderTop: '4px solid var(--accent-primary)',
                    borderRadius: '50%',
                    animation: 'spin 1s linear infinite'
                }} />
                <style>{`
          @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
          }
        `}</style>
            </div>
        );
    }

    return (
        <div className="container">
            <HeroSection article={featuredArticle} />

            <div className="page-grid">
                <main>
                    <div className="section-header">
                        <h2 className="section-title">Latest News</h2>
                    </div>
                    <CategoryFilter />
                    <NewsList />
                </main>
                <TrendingSidebar />
            </div>
        </div>
    );
}

export default Home;
