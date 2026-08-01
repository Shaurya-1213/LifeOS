export interface IAIMetadata {
  summary?: string;
  keywords?: string[];
  importance?: number;
  confidence?: number;
  lastGenerated?: Date;
  generatedBy?: string;
  version?: string;
}
