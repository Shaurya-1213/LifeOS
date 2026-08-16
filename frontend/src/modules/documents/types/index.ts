export enum DocumentType {
  Identity = 'Identity', Passport = 'Passport', DrivingLicense = 'Driving License', Aadhaar = 'Aadhaar', PAN = 'PAN', VehicleRC = 'Vehicle RC',
  Insurance = 'Insurance', PUC = 'PUC', Invoice = 'Invoice', Receipt = 'Receipt', MedicalReport = 'Medical Report', Prescription = 'Prescription',
  Certificate = 'Certificate', Warranty = 'Warranty', BusinessContract = 'Business Contract', GST = 'GST', Tax = 'Tax', Education = 'Education', Other = 'Other'
}

export enum OwnerType { Person = 'Person', Vehicle = 'Vehicle', Asset = 'Asset', Trip = 'Trip', Other = 'Other' }
export enum SecurityLevel { Public = 'Public', Private = 'Private', Confidential = 'Confidential', HighlyConfidential = 'Highly Confidential' }

export interface IDocumentCategory {
  _id: string;
  name: string;
  color: string;
  icon?: string;
  isSystem?: boolean;
}

export interface IDocumentTag {
  _id: string;
  name: string;
  color: string;
}

export interface IOCRMetadata {
  rawText: string;
  detectedFields?: Record<string, any>;
  confidence?: number;
  language?: string;
  processedDate?: string;
}

export interface IDocument {
  _id: string;
  title: string;
  documentType: DocumentType;
  category: string;
  ownerType: OwnerType;
  ownerId: string;
  securityLevel: SecurityLevel;
  documentNumber?: string;
  issueDate?: string;
  expiryDate?: string;
  issuingAuthority?: string;
  attachments?: string[];
  thumbnail?: string;
  favorite: boolean;
  tags?: string[];
  linkedDocuments?: string[];
  notes?: string;
  aiMetadata?: {
    summary: string | null;
    keywords: string[] | null;
    documentTypePrediction: string | null;
    ocrMetadata: IOCRMetadata | null;
    importance: number | null;
    categorySuggestion: string | null;
  };
}

export interface IFileMetadata {
  mimeType: string;
  fileSize: number;
  checksum?: string;
  pageCount?: number;
  imageDimensions?: { width: number, height: number };
  uploadSource?: string;
}

export interface IDocumentVersion {
  _id: string;
  document: string;
  versionNumber: number;
  attachment: string;
  fileMetadata: IFileMetadata;
  uploadedDate: string;
  uploadedBy: string;
  changeSummary?: string;
  active: boolean;
}

export interface IDocumentDashboard {
  recent: IDocument[];
  favorites: IDocument[];
  expiring: any[];
  expired: any[];
  categories: any[];
  storageUsed: number;
  timelinePreview: any[];
  ocrStatus: { total: number, completed: number };
  recentlyUploaded: IDocument[];
}

export interface IDocumentAnalytics {
  totalDocuments: number;
  categories: any[];
  storage: number;
  largestFiles: any[];
  expired: number;
  expiring: number;
  ocrCompleted: number;
  versions: number;
  averageFileSize: number;
}
