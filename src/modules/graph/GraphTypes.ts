export interface GraphNode {
  entityId: string;
  entityType: string;
  labels: string[];
  title: string;
  subtitle?: string;
  icon?: string;
  color?: string;
  deepLink?: string;
}

export interface GraphEdge {
  source: string;
  target: string;
  relationshipType: string;
  weight: number;
  confidence: number;
}

export interface GraphContextResponse {
  origin: GraphNode;
  edges: GraphEdge[];
  connectedNodes: GraphNode[];
}
