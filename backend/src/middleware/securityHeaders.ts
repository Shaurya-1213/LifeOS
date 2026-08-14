import helmet from 'helmet';

// Security Headers Middleware configuration
export const securityHeaders = helmet({
  contentSecurityPolicy: {
    directives: {
      defaultSrc: ["'self'"],
      // Allow API and Image connections as needed
      connectSrc: ["'self'", 'https:', 'http:'],
      imgSrc: ["'self'", 'data:', 'https:'],
      // Needed for some React Native debugging tools if running in web
      scriptSrc: ["'self'", "'unsafe-inline'"],
      styleSrc: ["'self'", "'unsafe-inline'"],
    },
  },
  // Disable strict cross origin isolation to avoid breaking expo/mobile assets
  crossOriginEmbedderPolicy: false,
  crossOriginResourcePolicy: { policy: "cross-origin" },
});
