import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import config from './config/index.js';
import routes from './routes/index.js';
import { errorHandler, notFoundHandler } from './middleware/errorHandler.js';

// Create Express app
const app = express();

// Security middleware
app.use(helmet());

// CORS configuration
app.use(cors({
    origin: config.corsOrigins,
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH'],
    allowedHeaders: ['Content-Type', 'Authorization']
}));

// Request parsing
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Logging
if (config.nodeEnv === 'development') {
    app.use(morgan('dev'));
}

// API Routes
app.use('/api', routes);

// Root endpoint
app.get('/', (req, res) => {
    res.json({
        name: 'NewsHub API',
        version: '1.0.0',
        description: 'Backend API for NewsHub - Breaking News & Market Insights',
        endpoints: {
            news: '/api/news',
            categories: '/api/categories',
            breaking: '/api/breaking',
            market: '/api/market',
            health: '/api/health'
        }
    });
});

// Error handling
app.use(notFoundHandler);
app.use(errorHandler);

// Start server
const PORT = config.port;

app.listen(PORT, () => {
    console.log(`
╔════════════════════════════════════════════╗
║                                            ║
║   🚀 NewsHub API Server                    ║
║                                            ║
║   Status:  Running                         ║
║   Port:    ${PORT}                            ║
║   Mode:    ${config.nodeEnv.padEnd(11)}                ║
║   URL:     http://localhost:${PORT}           ║
║                                            ║
╚════════════════════════════════════════════╝
  `);
});

export default app;
