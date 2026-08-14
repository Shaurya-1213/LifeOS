import { z } from 'zod';
import { DocumentType } from '../../../shared/constants/DocumentEnums';
import { OwnerType, SecurityLevel } from '../../../shared/constants/SharedEnums';

export const documentCategorySchema = z.object({
  body: z.object({
    name: z.string().min(1),
    color: z.string().min(1),
    icon: z.string().optional()
  })
});

export const documentTagSchema = z.object({
  body: z.object({
    name: z.string().min(1),
    color: z.string().min(1)
  })
});

const ocrMetadataSchema = z.object({
  rawText: z.string(),
  detectedFields: z.record(z.string(), z.any()).optional(),
  confidence: z.number().optional(),
  language: z.string().optional(),
  processedDate: z.string().or(z.date()).optional()
});

export const documentSchema = z.object({
  body: z.object({
    title: z.string().min(1),
    documentType: z.nativeEnum(DocumentType),
    category: z.string(),
    ownerType: z.nativeEnum(OwnerType),
    ownerId: z.string(),
    securityLevel: z.nativeEnum(SecurityLevel).optional(),
    documentNumber: z.string().optional(),
    issueDate: z.string().or(z.date()).optional(),
    expiryDate: z.string().optional(),
    issuingAuthority: z.string().optional(),
    attachments: z.array(z.string()).optional(),
    thumbnail: z.string().optional(),
    favorite: z.boolean().optional(),
    tags: z.array(z.string()).optional(),
    linkedDocuments: z.array(z.string()).optional(),
    notes: z.string().optional(),
    aiMetadata: z.object({
      summary: z.string().nullable(),
      keywords: z.array(z.string()).nullable(),
      documentTypePrediction: z.string().nullable(),
      ocrMetadata: ocrMetadataSchema.nullable(),
      importance: z.number().nullable(),
      categorySuggestion: z.string().nullable()
    }).optional()
  })
});

const fileMetadataSchema = z.object({
  mimeType: z.string(),
  fileSize: z.number(),
  checksum: z.string().optional(),
  pageCount: z.number().optional(),
  imageDimensions: z.object({
    width: z.number(),
    height: z.number()
  }).optional(),
  uploadSource: z.string().optional()
});

export const documentVersionSchema = z.object({
  body: z.object({
    document: z.string(),
    versionNumber: z.number(),
    attachment: z.string(),
    fileMetadata: fileMetadataSchema,
    uploadedDate: z.string().or(z.date()).optional(),
    uploadedBy: z.string(),
    changeSummary: z.string().optional(),
    active: z.boolean().optional()
  })
});
