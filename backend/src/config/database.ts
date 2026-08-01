import mongoose from 'mongoose';
import { env } from './env';
import { logger } from '../utils/logger';

const connectDB = async () => {
  const MAX_RETRIES = 5;
  let retries = 0;

  const tryConnect = async () => {
    try {
      const conn = await mongoose.connect(env.MONGO_URI);
      logger.info(`MongoDB Connected: ${conn.connection.host}`);
    } catch (error) {
      retries += 1;
      logger.error({ err: error }, `MongoDB Connection Error (Attempt ${retries}/${MAX_RETRIES})`);
      
      if (retries < MAX_RETRIES) {
        logger.info('Retrying connection in 5 seconds...');
        setTimeout(tryConnect, 5000);
      } else {
        logger.fatal('Max retries reached. Could not connect to MongoDB.');
        process.exit(1);
      }
    }
  };

  await tryConnect();
};

export default connectDB;

process.on('SIGINT', async () => {
  await mongoose.connection.close();
  logger.info('MongoDB connection closed due to app termination');
  process.exit(0);
});

process.on('SIGTERM', async () => {
  await mongoose.connection.close();
  logger.info('MongoDB connection closed due to app termination');
  process.exit(0);
});
