import { IApiKeyProvider, ApiKeyMetadata } from '../../interfaces/security/ApiKey';
import { ApiKeyModel } from '../../../modules/security/models/ApiKey';
import { TokenManager } from './TokenManager';
import { AuditEngine } from './AuditEngine';
import { AuditAction, AuditSeverity } from '../../constants/SecurityEnums';

export class ApiKeyManager implements IApiKeyProvider {
  private static instance: ApiKeyManager;
  private tokenManager: TokenManager;
  private auditEngine: AuditEngine;

  private constructor() {
    this.tokenManager = TokenManager.getInstance();
    this.auditEngine = AuditEngine.getInstance();
  }

  static getInstance(): ApiKeyManager {
    if (!ApiKeyManager.instance) {
      ApiKeyManager.instance = new ApiKeyManager();
    }
    return ApiKeyManager.instance;
  }

  async createApiKey(metadata: ApiKeyMetadata): Promise<{ key: string; hashedKey: string }> {
    // Generate secure token
    const { token, hash } = await this.tokenManager.generateSecureToken(32);
    
    // Prefix structure: sk_[type]_[random_chars]
    const typePrefix = metadata.type.toLowerCase();
    const prefix = `sk_${typePrefix}_${token.substring(0, 4)}`;
    
    // Complete key to return to user ONE TIME
    const fullKey = `${prefix}_${token}`;

    const apiKey = await ApiKeyModel.create({
      name: metadata.name,
      userId: metadata.userId,
      workspaceId: metadata.workspaceId,
      type: metadata.type,
      hashedSecret: hash, // Only store the hash
      prefix: prefix, // Store prefix to show in UI
      expiresAt: metadata.expiresAt,
      permissions: metadata.permissions || []
    });

    await this.auditEngine.logEvent({
      userId: metadata.userId,
      workspaceId: metadata.workspaceId,
      action: AuditAction.API_KEY_CREATED,
      severity: AuditSeverity.INFO,
      timestamp: new Date(),
      metadata: { keyId: apiKey._id, type: metadata.type }
    });

    return { key: fullKey, hashedKey: hash };
  }

  async validateApiKey(fullKey: string): Promise<boolean> {
    // Extract prefix and token
    const parts = fullKey.split('_');
    if (parts.length < 3) return false;
    
    // Find all keys that match this prefix
    const prefix = parts.slice(0, 3).join('_');
    const tokenPart = parts[parts.length - 1]; // The actual random part is the last part if we consider fullKey is prefix_token. Wait, fullKey was `${prefix}_${token}`. So `sk_type_abcd_123456...`. Prefix has 3 parts. Token is 4th.

    const potentialKeys = await ApiKeyModel.find({ 
      prefix, 
      isRevoked: false, 
      isDeleted: false 
    });

    for (const key of potentialKeys) {
      // Check expiration
      if (key.expiresAt && new Date() > key.expiresAt) {
        continue; // Expired
      }

      // Verify hash against the pure token part
      const isValid = await this.tokenManager.verifyToken(tokenPart, key.hashedSecret);
      if (isValid) {
        // Update last used at in background
        ApiKeyModel.updateOne({ _id: key._id }, { lastUsedAt: new Date() }).exec();
        return true;
      }
    }

    return false;
  }

  async getApiKeyDetails(fullKey: string) {
     const parts = fullKey.split('_');
     if (parts.length < 3) return null;
     const prefix = parts.slice(0, 3).join('_');
     const tokenPart = parts.slice(3).join('_');
 
     const potentialKeys = await ApiKeyModel.find({ 
       prefix, 
       isRevoked: false, 
       isDeleted: false 
     });
 
     for (const key of potentialKeys) {
       if (key.expiresAt && new Date() > key.expiresAt) continue;
       const isValid = await this.tokenManager.verifyToken(tokenPart, key.hashedSecret);
       if (isValid) return key;
     }
     return null;
  }

  async revokeApiKey(keyId: string): Promise<void> {
    const key = await ApiKeyModel.findByIdAndUpdate(keyId, { isRevoked: true });
    
    if (key) {
      await this.auditEngine.logEvent({
        userId: key.userId,
        workspaceId: key.workspaceId,
        action: AuditAction.API_KEY_REVOKED,
        severity: AuditSeverity.WARNING,
        timestamp: new Date(),
        metadata: { keyId }
      });
    }
  }
}

export const apiKeyManager = ApiKeyManager.getInstance();
