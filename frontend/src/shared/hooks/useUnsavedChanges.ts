import { useEffect } from 'react';
import { Alert, Platform } from 'react-native';
import { useNavigation } from '@react-navigation/native';

interface UseUnsavedChangesOptions {
  isDirty: boolean;
  title?: string;
  message?: string;
  discardText?: string;
  stayText?: string;
}

export function useUnsavedChanges({
  isDirty,
  title = 'Discard changes?',
  message = 'You have unsaved changes. Are you sure you want to leave without saving?',
  discardText = 'Discard',
  stayText = 'Keep Editing',
}: UseUnsavedChangesOptions) {
  const navigation = useNavigation<any>();

  useEffect(() => {
    if (!navigation?.addListener) return;

    const unsubscribe = navigation.addListener('beforeRemove', (e: any) => {
      if (!isDirty) {
        return;
      }

      // Prevent default behavior of leaving the screen
      e.preventDefault();

      if (Platform.OS === 'web') {
        // Web browser confirmation dialog
        const confirmDiscard = window.confirm(`${title}\n\n${message}`);
        if (confirmDiscard) {
          navigation.dispatch(e.data.action);
        }
      } else {
        // Native mobile Alert
        Alert.alert(
          title,
          message,
          [
            { text: stayText, style: 'cancel', onPress: () => {} },
            {
              text: discardText,
              style: 'destructive',
              onPress: () => navigation.dispatch(e.data.action),
            },
          ],
          { cancelable: true }
        );
      }
    });

    return unsubscribe;
  }, [navigation, isDirty, title, message, discardText, stayText]);
}
