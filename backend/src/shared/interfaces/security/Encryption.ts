export interface IEncryptionProvider {
  encrypt(payload: EncryptionPayload): Promise<string>;
  decrypt(ciphertext: string, context?: string): Promise<unknown>;
  hash(data: string): Promise<string>;
  compare(data: string, hash: string): Promise<boolean>;
}

export interface EncryptionPayload {
  data: unknown;
  context?: string;
}
