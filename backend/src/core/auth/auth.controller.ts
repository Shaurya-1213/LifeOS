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
      data: {
        ...tokens,
        token: tokens.accessToken,
        user: {
          id: 'mock_user_id_12345',
          email: 'admin@lifeos.com',
          name: 'Admin User'
        }
      },
    });
  }

  return sendResponse({
    res,
    status: 401,
    success: false,
    message: 'Invalid credentials',
  });
};

export const getMe = (req: any, res: Response) => {
  const userId = req.user?.id;
  if (!userId) {
    return sendResponse({ res, status: 401, success: false, message: 'Authentication required' });
  }

  return sendResponse({
    res,
    message: 'User profile retrieved',
    data: {
      id: userId,
      email: 'admin@lifeos.com',
      name: 'Admin User',
      role: 'admin'
    }
  });
};
