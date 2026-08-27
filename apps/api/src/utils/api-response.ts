import { Response } from 'express';

// Standardized REST Response Wrapper Utility
export const sendSuccess = <T>(res: Response, data: T, statusCode = 200) => {
  return res.status(statusCode).json({
    success: true,
    data,
  });
};

export const sendError = (res: Response, message: string, statusCode = 400) => {
  return res.status(statusCode).json({
    success: false,
    error: {
      message,
    },
  });
};
