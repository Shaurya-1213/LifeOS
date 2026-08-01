import { Request, Response } from 'express';
import { generateTokens } from './auth';
import { sendResponse } from '../../utils/response';

export const mockLogin = (req: Request, res: Response) => {
  const { email, password } = req.body;

  if (email === 'admin@lifeos.com' && password === 'password123') {
    const tokens = generateTokens('mock_user_id_12345');
    
    return sendResponse({
      res,
      message: 'Login successful',
      data: tokens,
    });
  }

  return sendResponse({
    res,
    status: 401,
    success: false,
    message: 'Invalid credentials',
  });
};
