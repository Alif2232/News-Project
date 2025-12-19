import NewsCard from './NewsCard';
import { useNewsStore } from '../../../store/newsStore';

function NewsList() {
    const { news, pagination, loadMore, isLoading } = useNewsStore();

    if (news.length === 0 && !isLoading) {
        return (
            <div className="no-results" style={{
                textAlign: 'center',
                padding: '3rem',
                color: 'var(--text-secondary)'
            }}>
                <svg
                    width="64"
                    height="64"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    style={{ opacity: 0.5, marginBottom: '1rem' }}
                >
                    <circle cx="11" cy="11" r="8" />
                    <line x1="21" y1="21" x2="16.65" y2="16.65" />
                </svg>
                <h3>No articles found</h3>
                <p>Try adjusting your search or category filters</p>
            </div>
        );
    }

    return (
        <>
            <div className="news-grid">
                {news.map((article, index) => (
                    <div
                        key={article.id}
                        className="animate-slide-up"
                        style={{ animationDelay: `${index * 0.1}s` }}
                    >
                        <NewsCard article={article} />
                    </div>
                ))}
            </div>

            {pagination.hasNext && (
                <div className="load-more">
                    <button
                        className="load-more-btn"
                        onClick={loadMore}
                        disabled={isLoading}
                    >
                        {isLoading ? 'Loading...' : 'Load More Articles'}
                    </button>
                </div>
            )}
        </>
    );
}

export default NewsList;
