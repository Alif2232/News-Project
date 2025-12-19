import { useNewsStore } from '../../../store/newsStore';

function BreakingTicker() {
    const { breakingNews } = useNewsStore();

    if (!breakingNews || breakingNews.length === 0) {
        return null;
    }

    const duplicatedNews = [...breakingNews, ...breakingNews];

    return (
        <div className="breaking-ticker">
            <div className="ticker-label">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" style={{ marginRight: '6px' }}>
                    <path d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
                BREAKING
            </div>
            <div className="ticker-content">
                <div className="ticker-track">
                    {duplicatedNews.map((news, index) => (
                        <span key={index} className="ticker-item">
                            {news}
                        </span>
                    ))}
                </div>
            </div>
        </div>
    );
}

export default BreakingTicker;
