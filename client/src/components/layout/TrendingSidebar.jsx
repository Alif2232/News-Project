import { useState, useEffect } from 'react';
import { useNewsStore } from '../../store/newsStore';

function MarketChart({ positive }) {
    const generatePath = () => {
        const points = [];
        const width = 80;
        const height = 35;
        let y = height / 2;

        for (let x = 0; x <= width; x += 10) {
            y = Math.max(5, Math.min(height - 5, y + (Math.random() - 0.5) * 15));
            points.push(`${x},${y}`);
        }

        return `M ${points.join(' L ')}`;
    };

    const pathData = generatePath();
    const color = positive ? '#10b981' : '#ef4444';

    return (
        <svg className="market-chart" viewBox="0 0 80 40" preserveAspectRatio="none">
            <path
                d={pathData}
                fill="none"
                stroke={color}
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
        </svg>
    );
}

function TrendingSidebar() {
    const { marketData } = useNewsStore();
    const [trendingNews, setTrendingNews] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const loadTrending = async () => {
            const { getTrendingNews } = useNewsStore.getState();
            const trending = await getTrendingNews();
            setTrendingNews(trending);
            setLoading(false);
        };

        loadTrending();
    }, []);

    return (
        <aside className="sidebar">
            <section className="sidebar-section">
                <h3 className="sidebar-title">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" />
                        <polyline points="17 6 23 6 23 12" />
                    </svg>
                    Trending Now
                </h3>
                <div className="trending-list">
                    {loading ? (
                        <div style={{ textAlign: 'center', padding: '1rem', color: 'var(--text-muted)' }}>
                            Loading...
                        </div>
                    ) : (
                        trendingNews.map((article, index) => (
                            <div key={article.id} className="trending-item">
                                <span className="trending-number">{index + 1}</span>
                                <div className="trending-content">
                                    <h4>{article.title}</h4>
                                    <span>{article.readTime} min read • {article.category}</span>
                                </div>
                            </div>
                        ))
                    )}
                </div>
            </section>

            <section className="sidebar-section">
                <h3 className="sidebar-title">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <line x1="12" y1="20" x2="12" y2="10" />
                        <line x1="18" y1="20" x2="18" y2="4" />
                        <line x1="6" y1="20" x2="6" y2="16" />
                    </svg>
                    Market Data
                </h3>
                <div className="market-grid">
                    {marketData.slice(0, 4).map(item => (
                        <div key={item.symbol} className="market-card">
                            <div className="market-header">
                                <span className="market-symbol">{item.symbol}</span>
                                <span className={`market-change ${item.positive ? 'positive' : 'negative'}`}>
                                    {item.positive ? '+' : ''}{item.change}%
                                </span>
                            </div>
                            <div className="market-value">
                                ${item.value.toLocaleString()}
                            </div>
                            <MarketChart positive={item.positive} />
                        </div>
                    ))}
                </div>
            </section>
        </aside>
    );
}

export default TrendingSidebar;
