import { v2 as cloudinary } from 'cloudinary';
import { env } from './env';
import { logger } from '../utils/logger';

export const connectCloudinary = () => {
  if (env.CLOUDINARY_URL) {
    logger.info('Cloudinary configured from CLOUDINARY_URL');
  } else {
    logger.warn('CLOUDINARY_URL is missing. Cloudinary integration will be disabled.');
  }
};

export default cloudinary;
