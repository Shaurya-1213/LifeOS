import { z } from 'zod';
import {
  CompanyStatus,
  ProjectStatus,
  ProjectPriority,
  IdeaStage,
  MeetingType,
  ClientType
} from '../../../shared/constants/BusinessEnums';

const businessAIMetadataSchema = z.object({
  summary: z.string().optional(),
  keywords: z.array(z.string()).optional(),
  businessScore: z.number().optional(),
  swot: z.object({
    strengths: z.array(z.string()),
    weaknesses: z.array(z.string()),
    opportunities: z.array(z.string()),
    threats: z.array(z.string())
  }).optional(),
  recommendations: z.array(z.string()).optional(),
  competitors: z.array(z.string()).optional(),
  feasibilityScore: z.number().optional(),
  riskLevel: z.string().optional(),
  marketPotential: z.string().optional()
});

export const companySchema = z.object({
  body: z.object({
    workspaceId: z.string().optional(),
    name: z.string().min(1),
    legalName: z.string().optional(),
    description: z.string().optional(),
    industry: z.string().optional(),
    website: z.string().optional(),
    email: z.string().optional(),
    phone: z.string().optional(),
    logo: z.string().optional(),
    address: z.string().optional(),
    foundedDate: z.string().or(z.date()).optional(),
    status: z.nativeEnum(CompanyStatus).optional(),
    favorite: z.boolean().optional(),
    notes: z.string().optional(),
    attachments: z.array(z.string()).optional(),
    aiMetadata: businessAIMetadataSchema.optional()
  })
});

export const projectSchema = z.object({
  body: z.object({
    workspaceId: z.string().optional(),
    company: z.string().min(1),
    name: z.string().min(1),
    description: z.string().optional(),
    status: z.nativeEnum(ProjectStatus).optional(),
    priority: z.nativeEnum(ProjectPriority).optional(),
    startDate: z.string().or(z.date()).optional(),
    targetDate: z.string().or(z.date()).optional(),
    completedDate: z.string().or(z.date()).optional(),
    budget: z.number().optional(),
    actualCost: z.number().optional(),
    teamMembers: z.array(z.string()).optional(),
    documents: z.array(z.string()).optional(),
    attachments: z.array(z.string()).optional(),
    notes: z.string().optional(),
    favorite: z.boolean().optional(),
    aiMetadata: businessAIMetadataSchema.optional()
  })
});

export const businessIdeaSchema = z.object({
  body: z.object({
    workspaceId: z.string().optional(),
    title: z.string().min(1),
    description: z.string().min(1),
    category: z.string().optional(),
    stage: z.nativeEnum(IdeaStage).optional(),
    priority: z.nativeEnum(ProjectPriority).optional(),
    relatedProject: z.string().optional(),
    estimatedRevenue: z.number().optional(),
    estimatedTimeline: z.string().optional(),
    problemStatement: z.string().optional(),
    solution: z.string().optional(),
    targetAudience: z.string().optional(),
    marketSize: z.string().optional(),
    competitors: z.array(z.string()).optional(),
    USP: z.string().optional(),
    attachments: z.array(z.string()).optional(),
    documents: z.array(z.string()).optional(),
    estimatedBudget: z.number().optional(),
    notes: z.string().optional(),
    favorite: z.boolean().optional(),
    aiMetadata: businessAIMetadataSchema.optional()
  })
});

export const clientSchema = z.object({
  body: z.object({
    workspaceId: z.string().optional(),
    clientType: z.nativeEnum(ClientType),
    ownerId: z.string().min(1),
    company: z.string().optional(),
    status: z.string().optional(),
    notes: z.string().optional(),
    favorite: z.boolean().optional()
  })
});

const actionItemSchema = z.object({
  title: z.string().min(1),
  completed: z.boolean().optional(),
  assignee: z.string().optional(),
  dueDate: z.string().or(z.date()).optional(),
  linkedTask: z.string().optional()
});

export const meetingSchema = z.object({
  body: z.object({
    workspaceId: z.string().optional(),
    company: z.string().optional(),
    project: z.string().optional(),
    title: z.string().min(1),
    agenda: z.string().optional(),
    meetingDate: z.string().or(z.date()),
    meetingType: z.nativeEnum(MeetingType).optional(),
    location: z.string().optional(),
    participants: z.array(z.string()).optional(),
    documents: z.array(z.string()).optional(),
    attachments: z.array(z.string()).optional(),
    meetingNotes: z.string().optional(),
    actionItems: z.array(actionItemSchema).optional(),
    favorite: z.boolean().optional()
  })
});
