import { useEffect } from 'react';
import { useParams } from 'react-router-dom';
import NewsList from '../components/features/news/NewsList';
import TrendingSidebar from '../components/layout/TrendingSidebar';
import { useNewsStore } from '../store/newsStore';

function Category() {
    const { category } = useParams();
    const { setSelectedCategory, categories } = useNewsStore();

    const categoryName = category.charAt(0).toUpperCase() + category.slice(1);

    useEffect(() => {
        const matchedCategory = categories.find(
            cat => cat.toLowerCase() === category.toLowerCase()
        );
        if (matchedCategory) {
            setSelectedCategory(matchedCategory);
        }
    }, [category, categories, setSelectedCategory]);

    return (
        <div className="container">
            <div style={{ padding: '2rem 0' }}>
                <span
                    style={{
                        display: 'inline-block',
                        padding: '0.25rem 1rem',
                        background: 'var(--accent-gradient)',
                        borderRadius: '9999px',
                        fontSize: '0.75rem',
                        fontWeight: 600,
                        textTransform: 'uppercase',
                        letterSpacing: '1px',
                        marginBottom: '1rem'
                    }}
                >
                    Category
                </span>
                <h1 style={{ fontSize: '2.5rem', fontWeight: 800 }}>{categoryName}</h1>
                <p style={{ color: 'var(--text-secondary)', marginTop: '0.5rem' }}>
                    Latest news and updates in {categoryName}
                </p>
            </div>

            <div className="page-grid">
                <main>
                    <NewsList />
                </main>
                <TrendingSidebar />
            </div>
        </div>
    );
}

export default Category;
