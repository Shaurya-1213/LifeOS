import { NavigationMetadata } from '../types';
import { NavigationProp } from '@react-navigation/native';

export class NavigationResolver {
  static navigate(navigation: NavigationProp<any>, metadata?: NavigationMetadata) {
    if (!metadata) return;

    if (metadata.deepLink) {
      return;
    }

    if (metadata.stack && metadata.screen) {
      navigation.navigate(metadata.stack, {
        screen: metadata.screen,
        params: metadata.params
      });
      return;
    }

    if (metadata.screen) {
      navigation.navigate(metadata.screen, metadata.params);
      return;
    }

    // Auto-resolve by entityType & entityId
    if (metadata.entityType && metadata.entityId) {
      const type = metadata.entityType.toLowerCase();
      const id = metadata.entityId;

      switch (type) {
        case 'trip':
          navigation.navigate('Travel', { screen: 'TripDetails', params: { id } });
          break;
        case 'place':
          navigation.navigate('Travel', { screen: 'PlaceDetails', params: { id } });
          break;
        case 'travel':
          navigation.navigate('Travel');
          break;
        case 'vehicle':
          navigation.navigate('Vehicle', { screen: 'VehicleDetails', params: { id } });
          break;
        case 'person':
        case 'contact':
          navigation.navigate('Personal', { screen: 'PersonDetails', params: { id } });
          break;
        case 'personal':
          navigation.navigate('Personal');
          break;
        case 'memory':
          navigation.navigate('Memories', { screen: 'MemoryDetails', params: { id } });
          break;
        case 'album':
          navigation.navigate('Memories', { screen: 'AlbumDetails', params: { id } });
          break;
        case 'achievement':
          navigation.navigate('Memories', { screen: 'AchievementDetails', params: { id } });
          break;
        case 'memories':
          navigation.navigate('Memories');
          break;
        case 'food':
        case 'fooditem':
          navigation.navigate('Food', { screen: 'FoodDetails', params: { id } });
          break;
        case 'entertainment':
        case 'media':
        case 'mediaitem':
          navigation.navigate('Entertainment', { screen: 'MediaDetails', params: { id } });
          break;
        case 'document':
        case 'documents':
          navigation.navigate('Documents', { screen: 'DocumentDetails', params: { id } });
          break;
        case 'business':
        case 'project':
        case 'businessproject':
          navigation.navigate('Business', { screen: 'ProjectDetails', params: { id } });
          break;
        case 'finance':
        case 'payment':
        case 'transaction':
          navigation.navigate('Finance');
          break;
        case 'task':
        case 'productivity':
          navigation.navigate('PlannerTab', { screen: 'TaskDetails', params: { id } });
          break;
        case 'workflow':
        case 'automation':
          navigation.navigate('SettingsTab', { screen: 'AutomationDetails', params: { id } });
          break;
        case 'notification':
        case 'notifications':
          navigation.navigate('SettingsTab', { screen: 'NotificationCenter' });
          break;
        case 'sync':
        case 'conflict':
          navigation.navigate('SettingsTab', { screen: 'SyncManagement' });
          break;
        case 'activity':
          navigation.navigate('ActivityFeedScreen');
          break;
        case 'favorites':
          navigation.navigate('FavoritesScreen');
          break;
        case 'recentlyviewed':
          navigation.navigate('RecentlyViewedScreen');
          break;
        case 'archived':
          navigation.navigate('ArchivedScreen');
          break;
        case 'recentlydeleted':
          navigation.navigate('RecentlyDeletedScreen');
          break;
        default:
          break;
      }
    }
  }
}
