import app from './app';
import { env, connectDB, connectCloudinary } from './config';
import { logger } from './utils/logger';

const startServer = async () => {
  try {
    await connectDB();
    connectCloudinary();

    const port = env.PORT || 5000;
    const server = app.listen(port, () => {
      logger.info(`Server running in ${env.NODE_ENV} mode on port ${port}`);
    });

    process.on('unhandledRejection', (err: any) => {
      logger.fatal(`Unhandled Rejection: ${err.message}`);
      server.close(() => process.exit(1));
    });

  } catch (error) {
    logger.fatal({ err: error }, 'Failed to start server');
    process.exit(1);
  }
};

startServer();
