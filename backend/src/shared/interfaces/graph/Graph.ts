export enum NodeType {
  Trip = 'Trip',
  Place = 'Place',
  Person = 'Person',
  Expense = 'Expense',
  Memory = 'Memory',
  Document = 'Document',
  Project = 'Project',
  Vehicle = 'Vehicle',
  FoodExperience = 'FoodExperience',
  Task = 'Task',
  Notification = 'Notification',
  Timeline = 'Timeline'
}

export enum RelationshipType {
  VISITED = 'VISITED',
  ATTENDED_BY = 'ATTENDED_BY',
  PAID_FOR = 'PAID_FOR',
  ATTACHED_TO = 'ATTACHED_TO',
  LOCATED_AT = 'LOCATED_AT',
  OWNS = 'OWNS',
  RELATED_TO = 'RELATED_TO'
}

export interface GraphMetadata {
  [key: string]: any;
}

export interface GraphNodeData {
  entityId: string;
  entityType: NodeType | string;
  labels: string[];
  title: string;
  subtitle?: string;
  icon?: string;
  color?: string;
  metadata?: GraphMetadata;
  deepLink?: string;
  searchable: boolean;
  favorite: boolean;
}

export interface GraphEdgeData {
  source: string; // GraphNode._id or entityId
  target: string;
  relationshipType: RelationshipType | string;
  weight: number;
  confidence: number;
  sourceType: 'Manual' | 'Automatic' | 'AI' | 'Import' | 'Migration';
  graphVersion: string;
  isActive: boolean;
  metadata?: GraphMetadata;
}

export interface GraphQuery {
  originEntityId: string;
  depth?: number;
  maxNodes?: number;
  relationshipTypes?: string[];
  nodeTypes?: string[];
  direction?: 'outbound' | 'inbound' | 'both';
  filters?: any;
  hydrate?: boolean;
}

export interface IGraphProvider {
  publishNodes(userId: string): Promise<GraphNodeData[]>;
  publishEdges(userId: string): Promise<GraphEdgeData[]>;
  refresh(): Promise<void>;
  health(): Promise<boolean>;
}
