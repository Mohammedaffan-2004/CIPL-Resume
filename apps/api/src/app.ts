import express from 'express';
import cors from 'cors';
import { env } from './config/env.js';
import { loggingMiddleware } from './middlewares/logging.middleware.js';
import { errorMiddleware } from './middlewares/error.middleware.js';

export const app = express();

// Middleware initialization
app.use(cors({ origin: env.CORS_ORIGIN }));
app.use(express.json());
app.use(loggingMiddleware);

// Health Check Endpoint
app.get('/api/health', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'API is running',
  });
});

// Centralized Global Error Handling Middleware
app.use(errorMiddleware);
