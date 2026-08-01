import { Router } from 'express';
import mongoose from 'mongoose';
import { sendResponse } from '../utils/response';
import { appConfig } from '../config';

const router = Router();

router.get('/', (req, res) => {
  const dbStatus = mongoose.connection.readyState === 1 ? 'connected' : 'disconnected';
  
  return sendResponse({
    res,
    message: 'LifeOS API is healthy',
    data: {
      status: 'UP',
      version: appConfig.version,
      uptime: process.uptime(),
      database: dbStatus,
    },
  });
});

export default router;
