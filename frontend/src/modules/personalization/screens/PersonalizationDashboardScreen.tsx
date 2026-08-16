import React from 'react';
import { ScrollView, Text, View, ActivityIndicator, Button } from 'react-native';
import { usePersonalizationProfile, useDomainAffinities, useResetPersonalization } from '../api/hooks';
import { PersonalizationStatusCard } from '../../../shared/components/personalization/PersonalizationStatusCard';
import { AffinityCard } from '../../../shared/components/personalization/AffinityCard';
import { PrivacyNoticeCard } from '../../../shared/components/personalization/PrivacyNoticeCard';

export const PersonalizationDashboardScreen = () => {
  const { data: profile, isLoading: profileLoading } = usePersonalizationProfile();
  const { data: affinities, isLoading: affinitiesLoading } = useDomainAffinities();
  const resetMutation = useResetPersonalization();

  if (profileLoading || affinitiesLoading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#12121A' }}>
        <ActivityIndicator size="large" color="#4CAF50" />
      </View>
    );
  }

  const handleReset = () => {
    resetMutation.mutate();
  };

  return (
    <ScrollView style={{ flex: 1, backgroundColor: '#12121A', padding: 16 }}>
      <Text style={{ color: '#fff', fontSize: 24, fontWeight: 'bold', marginBottom: 16 }}>Adaptive Experience</Text>
      
      <PersonalizationStatusCard />
      <PrivacyNoticeCard />

      <Text style={{ color: '#fff', fontSize: 20, fontWeight: 'bold', marginTop: 24, marginBottom: 12 }}>Domain Affinities</Text>
      {affinities && affinities.length > 0 ? (
        affinities.map(aff => <AffinityCard key={aff.domain} affinity={aff} />)
      ) : (
        <Text style={{ color: '#888', fontStyle: 'italic' }}>No significant interaction history yet.</Text>
      )}

      <View style={{ marginTop: 40, marginBottom: 60, padding: 16, backgroundColor: '#2C1E1E', borderRadius: 8 }}>
        <Text style={{ color: '#F44336', fontSize: 18, fontWeight: 'bold' }}>Data Control</Text>
        <Text style={{ color: '#ccc', marginVertical: 8 }}>
          Resetting personalization will clear your behavioral footprint, affinities, and restore default layouts. It will NOT delete your actual tasks, finances, or memories.
        </Text>
        <Button title={resetMutation.isPending ? "Resetting..." : "Reset Personalization"} color="#F44336" onPress={handleReset} disabled={resetMutation.isPending} />
      </View>
    </ScrollView>
  );
};
