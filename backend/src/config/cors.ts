import { CorsOptions } from 'cors';
import { env } from './env';

export const corsConfig: CorsOptions = {
  origin:
    env.NODE_ENV === 'production'
      ? ['https://lifeos.example.com']
      : (origin, callback) => {
          // Allow all origins in development while supporting credentials
          callback(null, true);
        },
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization', 'x-workspace-id', 'x-session-id', 'Accept'],
};
