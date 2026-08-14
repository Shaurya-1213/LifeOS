import crypto from 'crypto';
import bcrypt from 'bcrypt';
import { IEncryptionProvider, EncryptionPayload } from '../../interfaces/security/Encryption';

export class EncryptionService implements IEncryptionProvider {
  private static instance: EncryptionService;
  private readonly algorithm = 'aes-256-gcm';
  private readonly keyLength = 32; // 256 bits
  private readonly ivLength = 16;
  private readonly saltRounds = 10;
  
  // In a real production app, this should be fetched from KMS or secure env variables.
  private get masterKey(): Buffer {
    const secret = process.env.ENCRYPTION_MASTER_KEY;
    if (!secret) {
      // Provide a fallback for development ONLY. Will warn if used.
      if (process.env.NODE_ENV === 'production') {
        throw new Error('ENCRYPTION_MASTER_KEY is required in production');
      }
      return crypto.scryptSync('development-fallback-key', 'salt', this.keyLength);
    }
    return Buffer.from(secret, 'hex');
  }

  private constructor() {}

  static getInstance(): EncryptionService {
    if (!EncryptionService.instance) {
      EncryptionService.instance = new EncryptionService();
    }
    return EncryptionService.instance;
  }

  async encrypt(payload: EncryptionPayload): Promise<string> {
    const iv = crypto.randomBytes(this.ivLength);
    const cipher = crypto.createCipheriv(this.algorithm, this.masterKey, iv);
    
    // Add context to auth tag if provided
    if (payload.context) {
      cipher.setAAD(Buffer.from(payload.context));
    }

    const dataString = typeof payload.data === 'string' ? payload.data : JSON.stringify(payload.data);
    
    let encrypted = cipher.update(dataString, 'utf8', 'hex');
    encrypted += cipher.final('hex');
    
    const authTag = cipher.getAuthTag().toString('hex');
    
    // Format: iv:authTag:encryptedData
    return `${iv.toString('hex')}:${authTag}:${encrypted}`;
  }

  async decrypt(ciphertext: string, context?: string): Promise<unknown> {
    const parts = ciphertext.split(':');
    if (parts.length !== 3) {
      throw new Error('Invalid ciphertext format');
    }

    const [ivHex, authTagHex, encryptedHex] = parts;
    const iv = Buffer.from(ivHex, 'hex');
    const authTag = Buffer.from(authTagHex, 'hex');
    
    const decipher = crypto.createDecipheriv(this.algorithm, this.masterKey, iv);
    decipher.setAuthTag(authTag);

    if (context) {
      decipher.setAAD(Buffer.from(context));
    }

    let decrypted = decipher.update(encryptedHex, 'hex', 'utf8');
    decrypted += decipher.final('utf8');

    try {
      return JSON.parse(decrypted);
    } catch {
      return decrypted;
    }
  }

  async hash(data: string): Promise<string> {
    const salt = await bcrypt.genSalt(this.saltRounds);
    return bcrypt.hash(data, salt);
  }

  async compare(data: string, hash: string): Promise<boolean> {
    return bcrypt.compare(data, hash);
  }
}

export const encryptionService = EncryptionService.getInstance();
