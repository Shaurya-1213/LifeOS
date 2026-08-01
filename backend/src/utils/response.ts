import { Response } from 'express';

interface ApiResponseParams<T> {
  res: Response;
  status?: number;
  success?: boolean;
  message?: string;
  data?: T;
  meta?: any;
}

export const sendResponse = <T>({
  res,
  status = 200,
  success = true,
  message = 'Operation successful',
  data = null as any,
  meta = null,
}: ApiResponseParams<T>) => {
  return res.status(status).json({
    success,
    message,
    data,
    meta,
    timestamp: new Date().toISOString(),
  });
};
