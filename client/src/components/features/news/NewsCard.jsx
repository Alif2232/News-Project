import { Link } from 'react-router-dom';

function NewsCard({ article }) {
    // Format read time
    const readTime = typeof article.readTime === 'number'
        ? `${article.readTime} min read`
        : article.readTime;

    // Get author name and avatar
    const authorName = typeof article.author === 'object'
        ? article.author.name
        : article.author;
    const authorImage = typeof article.author === 'object'
        ? article.author.avatar
        : article.authorImage;

    return (
        <Link to={`/news/${article.id}`} className="news-card">
            <div className="news-card-image">
                <img src={article.image} alt={article.title} loading="lazy" />
                <span className="news-card-category">{article.category}</span>
            </div>
            <div className="news-card-body">
                <h3 className="news-card-title">{article.title}</h3>
                <p className="news-card-excerpt">{article.excerpt}</p>
                <div className="news-card-meta">
                    <div className="news-card-author">
                        <img
                            src={authorImage}
                            alt={authorName}
                            className="author-avatar"
                        />
                        <span>{authorName}</span>
                    </div>
                    <span>{readTime}</span>
                </div>
            </div>
        </Link>
    );
}

export default NewsCard;
