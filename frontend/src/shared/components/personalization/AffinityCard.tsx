import React from 'react';
import { View, Text } from 'react-native';
import { DomainAffinity } from '../../../modules/personalization/types';

export const AffinityCard = ({ affinity }: { affinity: DomainAffinity }) => {
  const percentage = Math.round(affinity.score * 100);
  
  return (
    <View style={{ padding: 12, backgroundColor: '#2C2C3E', borderRadius: 6, marginVertical: 4 }}>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
        <Text style={{ color: '#fff', textTransform: 'capitalize', fontSize: 16 }}>{affinity.domain}</Text>
        <Text style={{ color: '#4CAF50', fontWeight: 'bold' }}>{percentage}% Affinity</Text>
      </View>
      <View style={{ height: 4, backgroundColor: '#444', borderRadius: 2, marginTop: 8 }}>
        <View style={{ height: 4, backgroundColor: '#4CAF50', borderRadius: 2, width: `${percentage}%` }} />
      </View>
    </View>
  );
};
