import React from 'react';
import { View, Text } from 'react-native';

export const PrivacyNoticeCard = () => {
  return (
    <View style={{ padding: 16, backgroundColor: 'rgba(255, 152, 0, 0.1)', borderColor: '#FF9800', borderWidth: 1, borderRadius: 8, marginVertical: 8 }}>
      <Text style={{ color: '#FF9800', fontSize: 16, fontWeight: 'bold' }}>Privacy Boundary Active</Text>
      <Text style={{ color: '#ccc', marginTop: 8, fontSize: 13, lineHeight: 20 }}>
        Personalization is deterministic. No hidden ML profiling exists.
        Your raw interaction history is NEVER exposed to the AI Assistant. 
        The AI only sees explicit preferences and normalized domain affinities (e.g., "Finance: High").
        Critical widgets and security alerts are never suppressed.
      </Text>
    </View>
  );
};
