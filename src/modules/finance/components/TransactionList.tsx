import React, { useState, useMemo } from 'react';
import { View, Text, FlatList, TextInput, StyleSheet, TouchableOpacity } from 'react-native';
import { useAppTheme } from '../../../theme/ThemeProvider';

export interface TransactionItemProps {
  id: string;
  title: string;
  subtitle: string;
  amount: number;
  date: string;
  type: 'payment' | 'lent' | 'borrowed';
  onPress: (id: string) => void;
}

interface TransactionListProps {
  data: TransactionItemProps[];
  searchPlaceholder?: string;
  emptyText?: string;
}

export const TransactionList: React.FC<TransactionListProps> = ({
  data,
  searchPlaceholder = 'Search...',
  emptyText = 'No transactions found.',
}) => {
  const { theme } = useAppTheme(); const colors = theme.colors;
  const [search, setSearch] = useState('');
  const [sortOrder, setSortOrder] = useState<'newest' | 'oldest' | 'highest' | 'lowest'>('newest');

  const filteredData = useMemo(() => {
    let result = data;
    
    if (search) {
      const lowerSearch = search.toLowerCase();
      result = result.filter(item => 
        item.title.toLowerCase().includes(lowerSearch) || 
        item.subtitle.toLowerCase().includes(lowerSearch)
      );
    }
    
    result = [...result].sort((a, b) => {
      if (sortOrder === 'newest') return new Date(b.date).getTime() - new Date(a.date).getTime();
      if (sortOrder === 'oldest') return new Date(a.date).getTime() - new Date(b.date).getTime();
      if (sortOrder === 'highest') return b.amount - a.amount;
      if (sortOrder === 'lowest') return a.amount - b.amount;
      return 0;
    });
    
    return result;
  }, [data, search, sortOrder]);

  const renderItem = ({ item }: { item: TransactionItemProps }) => (
    <TouchableOpacity 
      style={[styles.item, { backgroundColor: colors.card, borderColor: colors.border }]}
      onPress={() => item.onPress(item.id)}
    >
      <View style={styles.itemLeft}>
        <Text style={[styles.itemTitle, { color: colors.text }]}>{item.title}</Text>
        <Text style={[styles.itemSubtitle, { color: colors.secondary }]}>{item.subtitle} • {new Date(item.date).toLocaleDateString()}</Text>
      </View>
      <View style={styles.itemRight}>
        <Text style={[styles.itemAmount, { color: item.type === 'payment' ? colors.danger : (item.type === 'lent' ? colors.success : colors.warning) }]}>
          ${item.amount.toLocaleString('en-US', { minimumFractionDigits: 2 })}
        </Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <View style={styles.controls}>
        <TextInput
          style={[styles.searchInput, { backgroundColor: colors.card, color: colors.text, borderColor: colors.border }]}
          placeholder={searchPlaceholder}
          placeholderTextColor={colors.secondary}
          value={search}
          onChangeText={setSearch}
        />
        <View style={styles.sortContainer}>
          {['newest', 'oldest', 'highest', 'lowest'].map(order => (
            <TouchableOpacity 
              key={order} 
              onPress={() => setSortOrder(order as any)}
              style={[styles.sortBadge, sortOrder === order && { backgroundColor: colors.primary }]}
            >
              <Text style={{ color: sortOrder === order ? '#FFF' : colors.secondary, fontSize: 12 }}>
                {order}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      <FlatList
        data={filteredData}
        keyExtractor={item => item.id}
        renderItem={renderItem}
        contentContainerStyle={styles.listContainer}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={{ color: colors.secondary }}>{emptyText}</Text>
          </View>
        }
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  controls: { padding: 16, gap: 12 },
  searchInput: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 8,
    borderWidth: 1,
    fontSize: 16,
  },
  sortContainer: {
    flexDirection: 'row',
    gap: 8,
    flexWrap: 'wrap',
  },
  sortBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: 'transparent',
    backgroundColor: 'rgba(0,0,0,0.05)',
  },
  listContainer: { padding: 16, paddingTop: 0, gap: 12 },
  item: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
  },
  itemLeft: { flex: 1, justifyContent: 'center' },
  itemRight: { justifyContent: 'center', alignItems: 'flex-end' },
  itemTitle: { fontSize: 16, fontWeight: '600', marginBottom: 4 },
  itemSubtitle: { fontSize: 13 },
  itemAmount: { fontSize: 16, fontWeight: '700' },
  emptyContainer: { padding: 32, alignItems: 'center' },
});
