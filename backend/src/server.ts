import app from './app';
import mongoose from 'mongoose';
import { env, connectDB, connectCloudinary } from './config';
import { logger } from './utils/logger';
import { bootstrap } from './bootstrap';
import { EnvironmentValidator } from './core/config/EnvironmentValidator';

const startServer = async () => {
  try {
    // Validate environment and fail fast if invalid
    EnvironmentValidator.enforceStartup();

    await connectDB();
    connectCloudinary();
    
    // Run seed and registry initialization
    await bootstrap();

    const port = env.PORT || 5000;
    const server = app.listen(port, () => {
      logger.info(`Server running in ${env.NODE_ENV} mode on port ${port}`);
    });

    const gracefulShutdown = (signal: string) => {
      logger.info(`${signal} signal received: closing HTTP server and database connections`);
      server.close(async () => {
        logger.info('HTTP server closed');
        try {
          await mongoose.connection.close();
          logger.info('MongoDB connection closed');
          process.exit(0);
        } catch (err: any) {
          logger.error({ err }, 'Error closing MongoDB connection');
          process.exit(1);
        }
      });
    };

    process.on('SIGTERM', () => gracefulShutdown('SIGTERM'));
    process.on('SIGINT', () => gracefulShutdown('SIGINT'));

    process.on('unhandledRejection', (err: any) => {
      logger.fatal(`Unhandled Rejection: ${err?.message || err}`);
      server.close(() => process.exit(1));
    });

  } catch (error) {
    logger.fatal({ err: error }, 'Failed to start server');
    process.exit(1);
  }
};

startServer();
