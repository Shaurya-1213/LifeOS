import { SecretModel } from '../../../modules/security/models/Secret';
import { EncryptionService } from './EncryptionService';

export class SecretManager {
  private static instance: SecretManager;
  private encryptionService: EncryptionService;

  private constructor() {
    this.encryptionService = EncryptionService.getInstance();
  }

  static getInstance(): SecretManager {
    if (!SecretManager.instance) {
      SecretManager.instance = new SecretManager();
    }
    return SecretManager.instance;
  }

  async storeSecret(name: string, value: string, workspaceId?: string, description?: string): Promise<void> {
    const context = workspaceId || 'global';
    const ciphertext = await this.encryptionService.encrypt({ data: value, context });
    
    const [iv, authTag, encryptedData] = ciphertext.split(':');

    await SecretModel.updateOne(
      { name, workspaceId: workspaceId || null },
      { 
        $set: { 
          encryptedData, 
          iv, 
          authTag, 
          keyVersion: 'v1',
          description 
        } 
      },
      { upsert: true }
    );
  }

  async retrieveSecret(name: string, workspaceId?: string): Promise<string | null> {
    const secret = await SecretModel.findOne({ name, workspaceId: workspaceId || null, isDeleted: false });
    if (!secret) return null;

    const context = workspaceId || 'global';
    const ciphertext = `${(secret as any).iv}:${(secret as any).authTag}:${secret.encryptedData}`;
    
    try {
      const decrypted = await this.encryptionService.decrypt(ciphertext, context);
      return typeof decrypted === 'string' ? decrypted : JSON.stringify(decrypted);
    } catch (error) {
      console.error(`Failed to decrypt secret ${name}`);
      return null;
    }
  }
}

export const secretManager = SecretManager.getInstance();
