export enum CompanyStatus { Planning = 'Planning', Active = 'Active', Inactive = 'Inactive', Closed = 'Closed', Archived = 'Archived' }
export enum ProjectStatus { Planning = 'Planning', Active = 'Active', OnHold = 'On Hold', Completed = 'Completed', Cancelled = 'Cancelled' }
export enum ProjectPriority { Low = 'Low', Medium = 'Medium', High = 'High', Critical = 'Critical' }
export enum IdeaStage { Concept = 'Concept', Research = 'Research', Validation = 'Validation', Prototype = 'Prototype', MVP = 'MVP', Development = 'Development', Launched = 'Launched', Archived = 'Archived' }
export enum MeetingType { Online = 'Online', Offline = 'Offline', Hybrid = 'Hybrid' }
export enum ClientType { Person = 'Person', Company = 'Company' }

export interface IBusinessAIMetadata {
  summary?: string;
  keywords?: string[];
  businessScore?: number;
  swot?: { strengths: string[]; weaknesses: string[]; opportunities: string[]; threats: string[]; };
  recommendations?: string[];
  competitors?: string[];
  feasibilityScore?: number;
  riskLevel?: string;
  marketPotential?: string;
}

export interface ICompany {
  _id: string;
  name: string;
  legalName?: string;
  description?: string;
  industry?: string;
  website?: string;
  email?: string;
  phone?: string;
  logo?: string;
  address?: string;
  foundedDate?: string;
  status: CompanyStatus;
  favorite: boolean;
  notes?: string;
  attachments?: string[];
  aiMetadata?: IBusinessAIMetadata;
}

export interface IProject {
  _id: string;
  company: string;
  name: string;
  description?: string;
  status: ProjectStatus;
  priority: ProjectPriority;
  startDate?: string;
  targetDate?: string;
  completedDate?: string;
  budget?: number;
  actualCost?: number;
  teamMembers?: string[];
  documents?: string[];
  attachments?: string[];
  notes?: string;
  favorite: boolean;
  aiMetadata?: IBusinessAIMetadata;
}

export interface IBusinessIdea {
  _id: string;
  title: string;
  description: string;
  category?: string;
  stage: IdeaStage;
  priority: ProjectPriority;
  relatedProject?: string;
  estimatedRevenue?: number;
  estimatedTimeline?: string;
  problemStatement?: string;
  solution?: string;
  targetAudience?: string;
  marketSize?: string;
  competitors?: string[];
  USP?: string;
  attachments?: string[];
  documents?: string[];
  estimatedBudget?: number;
  notes?: string;
  favorite: boolean;
  aiMetadata?: IBusinessAIMetadata;
}

export interface IClient {
  _id: string;
  clientType: ClientType;
  ownerId: string;
  company?: string;
  status: string;
  notes?: string;
  favorite: boolean;
}

export interface IActionItem {
  title: string;
  completed: boolean;
  assignee?: string;
  dueDate?: string;
  linkedTask?: string;
}

export interface IMeeting {
  _id: string;
  company?: string;
  project?: string;
  title: string;
  agenda?: string;
  meetingDate: string;
  meetingType: MeetingType;
  location?: string;
  participants?: string[];
  documents?: string[];
  attachments?: string[];
  meetingNotes?: string;
  actionItems?: IActionItem[];
  favorite: boolean;
}

export interface IBusinessDashboard {
  companies: ICompany[];
  activeProjects: IProject[];
  upcomingMeetings: IMeeting[];
  recentIdeas: IBusinessIdea[];
  recentDocuments: any[];
  businessExpenses: any[];
  timelinePreview: any[];
  analyticsSnapshot: any;
}

export interface IBusinessAnalytics {
  companies: number;
  projects: number;
  ideas: number;
  clients: number;
  meetings: number;
  activeProjects: number;
  completedProjects: number;
  ideasByStage: any[];
  monthlyActivity: any[];
  estimatedBudget: number;
  actualCost: number;
  businessGrowth: number;
  topClients: any[];
}
