import express from 'express';
import helmet from 'helmet';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import compression from 'compression';
import pinoHttp from 'pino-http';

import { corsConfig, appConfig } from './config';
import { logger } from './utils/logger';
import apiRoutes from './routes';
import { errorHandler, notFoundHandler } from './middleware/error';

import { securityHeaders } from './middleware/securityHeaders';
import { standardRateLimiter } from './middleware/rateLimiter';
import { requestContextMiddleware } from './middleware/RequestContextMiddleware';

const app = express();

app.use(securityHeaders);
app.use(standardRateLimiter);
app.use(requestContextMiddleware);
app.use(cors(corsConfig));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(compression());

app.use(
  pinoHttp({
    logger,
    autoLogging: {
      ignore: (req) => req.url === `${appConfig.apiPrefix}/health`,
    },
  })
);

app.use(appConfig.apiPrefix, apiRoutes);

app.use(notFoundHandler);
app.use(errorHandler);

export default app;
