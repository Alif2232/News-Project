import { useEffect } from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import BreakingTicker from './components/features/news/BreakingTicker';
import Home from './pages/Home';
import NewsDetail from './pages/NewsDetail';
import Category from './pages/Category';
import { useThemeStore } from './store/themeStore';

function App() {
    const { initTheme } = useThemeStore();

    useEffect(() => {
        initTheme();
    }, [initTheme]);

    return (
        <div className="app has-ticker">
            <Navbar />
            <BreakingTicker />

            <main className="main-content">
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/news/:id" element={<NewsDetail />} />
                    <Route path="/category/:category" element={<Category />} />
                </Routes>
            </main>

            <Footer />
        </div>
    );
}

export default App;
