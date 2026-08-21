import { NavigationMetadata } from '../types';
import { NavigationProp } from '@react-navigation/native';

export class NavigationResolver {
  private static normalizeStack(stackName: string): string {
    const map: Record<string, string> = {
      Travel: 'TravelStack',
      Vehicle: 'VehicleStack',
      Personal: 'PersonalStack',
      Memories: 'MemoriesStack',
      Food: 'FoodStack',
      Entertainment: 'EntertainmentStack',
      Documents: 'DocumentStack',
      Document: 'DocumentStack',
      Business: 'BusinessStack',
      Productivity: 'ProductivityStack',
      Planner: 'ProductivityStack',
      Search: 'SearchStack',
      Settings: 'SettingsStack',
      Profile: 'SettingsStack',
      Home: 'HomeStack',
      Explore: 'ExploreStack',
    };
    return map[stackName] || stackName;
  }

  static navigate(navigation: NavigationProp<any>, metadata?: NavigationMetadata) {
    if (!metadata) return;

    if (metadata.deepLink) {
      // Optional deep link string resolution can fall through or be parsed
    }

    if (metadata.stack && metadata.screen) {
      const normalizedStack = this.normalizeStack(metadata.stack);
      try {
        navigation.navigate(normalizedStack, {
          screen: metadata.screen,
          params: metadata.params,
        });
        return;
      } catch {
        navigation.navigate(metadata.screen, metadata.params);
        return;
      }
    }

    if (metadata.screen) {
      navigation.navigate(metadata.screen, metadata.params);
      return;
    }

    // Auto-resolve by entityType & entityId
    if (metadata.entityType) {
      const type = metadata.entityType.toLowerCase();
      const id = metadata.entityId;

      switch (type) {
        case 'trip':
          navigation.navigate('TravelStack', { screen: 'TripDetails', params: { id } });
          break;
        case 'place':
          navigation.navigate('TravelStack', { screen: 'PlaceDetails', params: { id } });
          break;
        case 'travel':
          navigation.navigate('TravelStack', { screen: 'TravelDashboard' });
          break;
        case 'vehicle':
          navigation.navigate('VehicleStack', { screen: 'VehicleDetails', params: { id } });
          break;
        case 'person':
        case 'contact':
        case 'family':
          navigation.navigate('PersonalStack', { screen: 'PersonDetails', params: { id } });
          break;
        case 'medical':
          navigation.navigate('PersonalStack', { screen: 'MedicalRecordDetails', params: { id } });
          break;
        case 'personal':
          navigation.navigate('PersonalStack', { screen: 'PersonalDashboard' });
          break;
        case 'memory':
          navigation.navigate('MemoriesStack', { screen: 'MemoryDetails', params: { id } });
          break;
        case 'album':
          navigation.navigate('MemoriesStack', { screen: 'AlbumDetails', params: { id } });
          break;
        case 'achievement':
          navigation.navigate('MemoriesStack', { screen: 'AchievementDetails', params: { id } });
          break;
        case 'memories':
          navigation.navigate('MemoriesStack', { screen: 'MemoryDashboard' });
          break;
        case 'food':
        case 'fooditem':
          navigation.navigate('FoodStack', { screen: 'FoodDetails', params: { id } });
          break;
        case 'experience':
          navigation.navigate('FoodStack', { screen: 'ExperienceDetails', params: { id } });
          break;
        case 'entertainment':
        case 'media':
        case 'mediaitem':
          navigation.navigate('EntertainmentStack', { screen: 'MediaDetails', params: { id } });
          break;
        case 'document':
        case 'documents':
          navigation.navigate('DocumentStack', { screen: 'DocumentDetails', params: { id } });
          break;
        case 'company':
          navigation.navigate('BusinessStack', { screen: 'CompanyDetails', params: { id } });
          break;
        case 'project':
        case 'businessproject':
          navigation.navigate('BusinessStack', { screen: 'ProjectDetails', params: { id } });
          break;
        case 'client':
          navigation.navigate('BusinessStack', { screen: 'ClientDetails', params: { id } });
          break;
        case 'idea':
          navigation.navigate('BusinessStack', { screen: 'IdeaDetails', params: { id } });
          break;
        case 'meeting':
          navigation.navigate('BusinessStack', { screen: 'MeetingDetails', params: { id } });
          break;
        case 'business':
          navigation.navigate('BusinessStack', { screen: 'BusinessDashboard' });
          break;
        case 'finance':
        case 'payment':
        case 'transaction':
          navigation.navigate('HomeStack', { screen: 'PaymentList' });
          break;
        case 'task':
        case 'productivity':
        case 'routine':
          navigation.navigate('ProductivityStack', { screen: 'PlannerScreen' });
          break;
        case 'workflow':
        case 'automation':
          navigation.navigate('WorkflowExecutionDetailsScreen', { id });
          break;
        case 'notification':
        case 'notifications':
          navigation.navigate('HomeStack', { screen: 'NotificationCenter' });
          break;
        case 'sync':
        case 'conflict':
          navigation.navigate('SyncDashboardScreen');
          break;
        case 'security':
          navigation.navigate('SecurityDashboardScreen');
          break;
        case 'intelligence':
          navigation.navigate('IntelligenceScreen');
          break;
        case 'timeline':
          navigation.navigate('TimelineHomeScreen');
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
        case 'explore':
          navigation.navigate('ExploreScreen');
          break;
        default:
          break;
      }
    }
  }
}
