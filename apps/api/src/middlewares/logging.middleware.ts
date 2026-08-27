import { Request, Response, NextFunction } from 'express';
import { logger } from '../utils/logger.js';

// HTTP Request Logging Middleware Boundary
export const loggingMiddleware = (req: Request, res: Response, next: NextFunction) => {
  logger.info(`${req.method} ${req.url}`);
  next();
};
