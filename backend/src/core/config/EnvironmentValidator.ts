import { env } from '../../config/env';

export interface ValidationResult {
  isValid: boolean;
  errors: string[];
  warnings: string[];
}

export class EnvironmentValidator {
  private static UNSAFE_PRODUCTION_VALUES = [
    'user123',
    'workspace123',
    'mock_user',
    'mock_workspace',
    'localhost',
    '127.0.0.1',
    'development-secret',
    'test-secret',
    'password123',
    'supersecretjwtkeythatshouldbechanged',
    'supersecretrefreshkeythatshouldbechanged'
  ];

  static validate(isProduction = env.NODE_ENV === 'production'): ValidationResult {
    const errors: string[] = [];
    const warnings: string[] = [];

    // Mandatory variables check
    if (!env.MONGO_URI) {
      errors.push('MONGO_URI is required');
    }
    if (!env.JWT_SECRET) {
      errors.push('JWT_SECRET is required');
    }
    if (!env.JWT_REFRESH_SECRET) {
      errors.push('JWT_REFRESH_SECRET is required');
    }

    // Secret length validation
    if (env.JWT_SECRET && env.JWT_SECRET.length < 16) {
      errors.push('JWT_SECRET must be at least 16 characters long');
    }
    if (env.JWT_REFRESH_SECRET && env.JWT_REFRESH_SECRET.length < 16) {
      errors.push('JWT_REFRESH_SECRET must be at least 16 characters long');
    }

    // Unsafe fallbacks check in production
    if (isProduction) {
      for (const unsafe of this.UNSAFE_PRODUCTION_VALUES) {
        if (env.JWT_SECRET?.toLowerCase().includes(unsafe)) {
          errors.push(`Unsafe JWT_SECRET containing default development pattern: '${unsafe}'`);
        }
        if (env.JWT_REFRESH_SECRET?.toLowerCase().includes(unsafe)) {
          errors.push(`Unsafe JWT_REFRESH_SECRET containing default development pattern: '${unsafe}'`);
        }
        if (env.MONGO_URI?.toLowerCase().includes(unsafe) && (unsafe === 'localhost' || unsafe === '127.0.0.1')) {
          warnings.push('Production MongoDB URI is pointing to localhost / loopback interface');
        }
      }

      if (!env.CORS_ORIGIN || env.CORS_ORIGIN === '*') {
        warnings.push('CORS_ORIGIN is unrestricted or wildcard in production');
      }
    }

    return {
      isValid: errors.length === 0,
      errors,
      warnings
    };
  }

  static enforceStartup(): void {
    const result = this.validate();
    if (!result.isValid) {
      console.error('❌ FATAL: Production environment validation failed:');
      result.errors.forEach(err => console.error(`  - ${err}`));
      if (env.NODE_ENV === 'production') {
        process.exit(1);
      }
    }
  }
}
