import { Request, Response, NextFunction } from 'express';

// Global Error Handler Middleware Boundary
export const errorMiddleware = (err: Error, req: Request, res: Response, next: NextFunction) => {
  const statusCode = 500;
  res.status(statusCode).json({
    success: false,
    error: {
      message: err.message || 'Internal Server Error',
    },
  });
};
