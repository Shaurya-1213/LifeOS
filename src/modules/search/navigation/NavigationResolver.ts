import { NavigationMetadata } from '../types';
import { NavigationProp } from '@react-navigation/native';

export class NavigationResolver {
  static navigate(navigation: NavigationProp<any>, metadata?: NavigationMetadata) {
    if (!metadata) return;

    if (metadata.deepLink) {
      // In a real app, handle deep link url
      console.log('Resolving deep link:', metadata.deepLink);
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
    }
  }
}
