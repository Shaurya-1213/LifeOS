import crypto from 'crypto';
import { EncryptionService } from './EncryptionService';

export class TokenManager {
  private static instance: TokenManager;
  private encryptionService: EncryptionService;

  private constructor() {
    this.encryptionService = EncryptionService.getInstance();
  }

  static getInstance(): TokenManager {
    if (!TokenManager.instance) {
      TokenManager.instance = new TokenManager();
    }
    return TokenManager.instance;
  }

  /**
   * Generates a cryptographically secure token and its hash
   * @param length length of the random bytes before hex encoding
   * @returns { token: plaintext token, hash: hashed token }
   */
  async generateSecureToken(length: number = 32): Promise<{ token: string; hash: string }> {
    const randomBytes = crypto.randomBytes(length);
    const token = randomBytes.toString('hex');
    const hash = await this.encryptionService.hash(token);
    
    return { token, hash };
  }

  async verifyToken(token: string, hash: string): Promise<boolean> {
    return this.encryptionService.compare(token, hash);
  }
}

export const tokenManager = TokenManager.getInstance();
