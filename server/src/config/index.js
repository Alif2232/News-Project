import dotenv from 'dotenv';

dotenv.config();

export default {
    port: process.env.PORT || 5000,
    nodeEnv: process.env.NODE_ENV || 'development',
    corsOrigins: ['http://localhost:5173', 'http://localhost:5174', 'http://localhost:3000']
};
