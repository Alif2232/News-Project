import { Link } from 'react-router-dom';

function HeroSection({ article }) {
    if (!article) return null;

    // Format read time
    const readTime = typeof article.readTime === 'number'
        ? `${article.readTime} min read`
        : article.readTime;

    // Get author name
    const authorName = typeof article.author === 'object'
        ? article.author.name
        : article.author;

    // Format date
    const formatDate = (dateString) => {
        if (!dateString) return article.date || '';
        const date = new Date(dateString);
        return date.toLocaleDateString('en-US', {
            month: 'short',
            day: 'numeric',
            year: 'numeric'
        });
    };

    return (
        <Link to={`/news/${article.id}`} className="hero-section">
            <img
                src={article.image}
                alt={article.title}
                className="hero-image"
            />
            <div className="hero-overlay"></div>
            <div className="hero-content">
                <span className="hero-category">{article.category}</span>
                <h1 className="hero-title">{article.title}</h1>
                <p className="hero-excerpt">{article.excerpt}</p>
                <div className="hero-meta">
                    <span>By {authorName}</span>
                    <span>•</span>
                    <span>{formatDate(article.publishedAt)}</span>
                    <span>•</span>
                    <span>{readTime}</span>
                </div>
            </div>
        </Link>
    );
}

export default HeroSection;
