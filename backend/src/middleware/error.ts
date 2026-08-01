import { Request, Response, NextFunction } from 'express';
import { logger } from '../utils/logger';
import { sendResponse } from '../utils/response';

export const errorHandler = (err: any, req: Request, res: Response, next: NextFunction) => {
  logger.error(err);

  const statusCode = err.statusCode || 500;
  const message = err.message || 'Internal Server Error';

  sendResponse({
    res,
    status: statusCode,
    success: false,
    message,
    data: null,
  });
};

export const notFoundHandler = (req: Request, res: Response, next: NextFunction) => {
  sendResponse({
    res,
    status: 404,
    success: false,
    message: `Resource not found: ${req.originalUrl}`,
  });
};
