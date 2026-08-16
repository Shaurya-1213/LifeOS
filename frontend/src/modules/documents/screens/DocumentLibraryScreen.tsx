import React, { useState, useMemo } from 'react';
import { View, TextInput, StyleSheet, TouchableOpacity } from 'react-native';
import { EntityList, EntityCard } from '@/shared/components/entity';
import { useDocuments } from '../api/hooks';
import { RootLayout } from '@/shared/components/RootLayout';
import { useNavigation } from '@react-navigation/native';
import { useAppTheme } from '@/theme/ThemeProvider';
import { Ionicons } from '@expo/vector-icons';
import { IDocument } from '../types';

export function DocumentLibraryScreen() {
  const { data, isLoading, error, refetch, isRefetching } = useDocuments();
  const navigation = useNavigation<any>();
  const { theme } = useAppTheme();
  const [search, setSearch] = useState('');

  const filtered = useMemo(() => {
    if (!data) return [];
    if (!search.trim()) return data;
    const q = search.toLowerCase();
    return data.filter((item: IDocument) =>
      item.title.toLowerCase().includes(q) ||
      item.documentType.toLowerCase().includes(q) ||
      (item.documentNumber || '').toLowerCase().includes(q) ||
      (item.issuingAuthority || '').toLowerCase().includes(q) ||
      (item.tags || []).some(t => t.toLowerCase().includes(q))
    );
  }, [data, search]);

  const getDocIcon = (type: string) => {
    const icons: Record<string, string> = {
      Passport: 'airplane-outline',
      DrivingLicense: 'car-outline',
      Aadhaar: 'card-outline',
      PAN: 'card-outline',
      VehicleRC: 'car-sport-outline',
      Insurance: 'shield-checkmark-outline',
      Invoice: 'receipt-outline',
      Receipt: 'receipt-outline',
      MedicalReport: 'medkit-outline',
      Prescription: 'bandage-outline',
      Certificate: 'ribbon-outline',
      Warranty: 'construct-outline',
      BusinessContract: 'briefcase-outline',
    };
    return icons[type] || 'document-text-outline';
  };

  return (
    <RootLayout scrollable={false}>
      <EntityList
        data={filtered}
        isLoading={isLoading}
        error={error}
        onRefresh={refetch}
        isRefreshing={isRefetching}
        keyExtractor={(item: IDocument) => item._id}
        emptyTitle="No Documents Found"
        emptySubtitle="Securely store your IDs, certificates, contracts and invoices."
        emptyActionLabel="Upload Document"
        onEmptyAction={() => navigation.navigate('UploadDocument')}
        ListHeaderComponent={
          <View style={styles.headerContainer}>
            <View style={[styles.searchBox, { backgroundColor: theme.colors.card, borderColor: theme.colors.border }]}>
              <Ionicons name="search" size={20} color={theme.colors.text + '80'} />
              <TextInput
                style={[styles.searchInput, { color: theme.colors.text }]}
                placeholder="Search documents, IDs, tags..."
                placeholderTextColor={theme.colors.text + '80'}
                value={search}
                onChangeText={setSearch}
              />
              {search.length > 0 && (
                <TouchableOpacity onPress={() => setSearch('')}>
                  <Ionicons name="close-circle" size={20} color={theme.colors.text + '80'} />
                </TouchableOpacity>
              )}
            </View>
            <TouchableOpacity
              style={[styles.addButton, { backgroundColor: theme.colors.primary }]}
              onPress={() => navigation.navigate('UploadDocument')}
            >
              <Ionicons name="add" size={24} color="#FFF" />
            </TouchableOpacity>
          </View>
        }
        renderItem={(item: IDocument) => (
          <EntityCard
            title={item.title}
            subtitle={[item.documentType, item.documentNumber, item.issuingAuthority].filter(Boolean).join(' · ')}
            icon={getDocIcon(item.documentType) as any}
            onPress={() => navigation.navigate('DocumentDetails', { id: item._id })}
            rightElement={
              item.favorite ? <Ionicons name="heart" size={20} color={theme.colors.primary} /> : undefined
            }
          />
        )}
      />
    </RootLayout>
  );
}

const styles = StyleSheet.create({
  headerContainer: { flexDirection: 'row', alignItems: 'center', marginBottom: 16 },
  searchBox: { flex: 1, flexDirection: 'row', alignItems: 'center', borderWidth: 1, borderRadius: 8, paddingHorizontal: 12, height: 44, marginRight: 12 },
  searchInput: { flex: 1, marginLeft: 8, fontSize: 16, height: 44 },
  addButton: { width: 44, height: 44, borderRadius: 22, justifyContent: 'center', alignItems: 'center' },
});
