export interface IApiKeyProvider {
  createApiKey(metadata: ApiKeyMetadata): Promise<{ key: string; hashedKey: string }>;
  validateApiKey(key: string): Promise<boolean>;
  revokeApiKey(keyId: string): Promise<void>;
}

export interface ApiKeyMetadata {
  name: string;
  userId: string;
  workspaceId?: string;
  type: string;
  expiresAt?: Date;
  permissions?: string[];
}
