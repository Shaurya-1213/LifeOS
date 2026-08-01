import { Request, Response, NextFunction } from 'express';
import { ZodError } from 'zod';
import { sendResponse } from '../utils/response';

export const validateRequest = (schema: any) => {
  return async (req: Request, res: Response, next: NextFunction) => {
    try {
      await schema.parseAsync({
        body: req.body,
        query: req.query,
        params: req.params,
      });
      next();
    } catch (error) {
      if (error instanceof ZodError) {
        return sendResponse({
          res,
          status: 400,
          success: false,
          message: 'Validation failed',
          data: error.issues,
        });
      }
      next(error);
    }
  };
};
