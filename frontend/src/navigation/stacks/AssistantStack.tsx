import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { AssistantStackParamList } from '@/shared/types/navigation';
import { ConversationScreen } from '@/modules/assistant/screens/ConversationScreen';

const Stack = createNativeStackNavigator<AssistantStackParamList>();

export function AssistantStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="ConversationScreen" component={ConversationScreen} />
    </Stack.Navigator>
  );
}
