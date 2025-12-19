import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { newsApi } from '../api/newsApi';

function NewsDetail() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [article, setArticle] = useState(null);
    const [relatedNews, setRelatedNews] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const loadArticle = async () => {
            setLoading(true);
            setError(null);

            try {
                const data = await newsApi.getById(id);
                setArticle(data);

                const related = await newsApi.getRelated(id, 3);
                setRelatedNews(related);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        loadArticle();
    }, [id]);

    if (loading) {
        return (
            <div className="container article-page" style={{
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

    if (error || !article) {
        return (
            <div className="container article-page" style={{ textAlign: 'center', paddingTop: '100px' }}>
                <h2>Article not found</h2>
                <p style={{ color: 'var(--text-secondary)', marginTop: '1rem' }}>
                    {error || "The article you're looking for doesn't exist."}
                </p>
                <button
                    onClick={() => navigate('/')}
                    className="load-more-btn"
                    style={{ marginTop: '2rem' }}
                >
                    Go Home
                </button>
            </div>
        );
    }

    // Format date
    const formatDate = (dateString) => {
        const date = new Date(dateString);
        return date.toLocaleDateString('en-US', {
            month: 'short',
            day: 'numeric',
            year: 'numeric'
        });
    };

    return (
        <div className="container">
            <article className="article-page">
                {/* Header */}
                <header className="article-header">
                    <Link
                        to={`/category/${article.category.toLowerCase()}`}
                        className="article-category"
                    >
                        {article.category}
                    </Link>
                    <h1 className="article-title">{article.title}</h1>

                    <div className="article-meta">
                        <div className="article-author">
                            <img src={article.author.avatar} alt={article.author.name} />
                            <div className="article-author-info">
                                <h4>{article.author.name}</h4>
                                <span>{formatDate(article.publishedAt)} • {article.readTime} min read</span>
                            </div>
                        </div>
                    </div>
                </header>

                {/* Featured Image */}
                <img
                    src={article.image}
                    alt={article.title}
                    className="article-image"
                />

                {/* Content */}
                <div className="article-content">
                    {article.content.split('\n\n').map((paragraph, index) => (
                        <p key={index}>{paragraph}</p>
                    ))}
                </div>

                {/* Tags */}
                {article.tags && article.tags.length > 0 && (
                    <div style={{ marginTop: '2rem', display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                        {article.tags.map(tag => (
                            <span
                                key={tag}
                                style={{
                                    padding: '0.25rem 0.75rem',
                                    background: 'var(--bg-tertiary)',
                                    borderRadius: '9999px',
                                    fontSize: '0.8rem',
                                    color: 'var(--text-secondary)'
                                }}
                            >
                                #{tag}
                            </span>
                        ))}
                    </div>
                )}

                {/* Related Articles */}
                {relatedNews.length > 0 && (
                    <div style={{ marginTop: '3rem', paddingTop: '2rem', borderTop: '1px solid var(--border-color)' }}>
                        <h3 style={{ marginBottom: '1.5rem' }}>Related Articles</h3>
                        <div className="news-grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))' }}>
                            {relatedNews.map(news => (
                                <Link
                                    key={news.id}
                                    to={`/news/${news.id}`}
                                    className="news-card"
                                    style={{ padding: '1rem' }}
                                >
                                    <h4 style={{ fontSize: '0.95rem', fontWeight: 600 }}>{news.title}</h4>
                                    <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '0.5rem', display: 'block' }}>
                                        {news.category} • {news.readTime} min read
                                    </span>
                                </Link>
                            ))}
                        </div>
                    </div>
                )}
            </article>
        </div>
    );
}

export default NewsDetail;
