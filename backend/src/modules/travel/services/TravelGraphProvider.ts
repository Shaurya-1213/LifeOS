import { IGraphProvider, GraphNodeData, GraphEdgeData, NodeType, RelationshipType } from '../../../shared/interfaces/graph/Graph';

export class TravelGraphProvider implements IGraphProvider {
  async publishNodes(userId: string): Promise<GraphNodeData[]> {
    return [
      {
        entityId: 'trip_123',
        entityType: NodeType.Trip,
        labels: ['Leisure', 'Europe'],
        title: 'Paris Summer Vacation',
        searchable: true,
        favorite: true,
        deepLink: 'lifeos://travel/trips/trip_123'
      },
      {
        entityId: 'place_456',
        entityType: NodeType.Place,
        labels: ['Restaurant', 'French'],
        title: 'Le Jules Verne',
        searchable: true,
        favorite: false
      }
    ];
  }

  async publishEdges(userId: string): Promise<GraphEdgeData[]> {
    return [
      {
        source: 'trip_123',
        target: 'place_456',
        relationshipType: RelationshipType.VISITED,
        weight: 1.0,
        confidence: 1.0,
        sourceType: 'Automatic',
        graphVersion: '1.0',
        isActive: true
      }
    ];
  }

  async refresh(): Promise<void> {}
  async health(): Promise<boolean> { return true; }
}
