import { Router } from 'express';
import mongoose from 'mongoose';
import { sendResponse } from '../utils/response';
import { appConfig } from '../config';

const router = Router();

// High-level API health
router.get('/', (req, res) => {
  const isDbConnected = mongoose.connection.readyState === 1;
  const dbStatus = isDbConnected ? 'connected' : 'disconnected';
  
  return sendResponse({
    res,
    message: 'LifeOS API is healthy',
    data: {
      status: isDbConnected ? 'UP' : 'DEGRADED',
      version: appConfig.version,
      uptime: process.uptime(),
      timestamp: new Date().toISOString(),
      database: dbStatus,
    },
  });
});

// Liveness probe (K8s / ECS process check)
router.get('/live', (req, res) => {
  return sendResponse({
    res,
    message: 'LifeOS API is live',
    data: {
      status: 'UP',
      uptime: process.uptime(),
    },
  });
});

// Readiness probe (checks database readiness)
router.get('/ready', (req, res) => {
  const isDbConnected = mongoose.connection.readyState === 1;

  if (isDbConnected) {
    return sendResponse({
      res,
      message: 'LifeOS API is ready to receive traffic',
      data: {
        status: 'READY',
        database: 'connected',
      },
    });
  }

  return sendResponse({
    res,
    status: 503,
    success: false,
    message: 'LifeOS API is not ready (Database disconnected)',
    data: {
      status: 'NOT_READY',
      database: 'disconnected',
    },
  });
});

export default router;
