import React from 'react';
import { View, Text, Switch } from 'react-native';
import { usePersonalizationStore } from '../../../modules/personalization/state/PersonalizationStore';

export const PersonalizationStatusCard = () => {
  const { isPersonalizationEnabled, setPersonalizationEnabled } = usePersonalizationStore();
  
  return (
    <View style={{ padding: 16, backgroundColor: '#1E1E2D', borderRadius: 8, marginVertical: 8 }}>
      <Text style={{ color: '#fff', fontSize: 18, fontWeight: 'bold' }}>Experience Personalization</Text>
      <Text style={{ color: '#ccc', marginTop: 4 }}>
        LifeOS learns from your non-sensitive interactions to rank dashboard widgets and search results.
      </Text>
      <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 12 }}>
        <Text style={{ color: '#fff', flex: 1 }}>Enable Personalization</Text>
        <Switch 
          value={isPersonalizationEnabled}
          onValueChange={setPersonalizationEnabled}
          trackColor={{ false: '#444', true: '#4CAF50' }}
        />
      </View>
    </View>
  );
};
