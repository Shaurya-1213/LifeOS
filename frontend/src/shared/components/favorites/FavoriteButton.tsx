import React from 'react';
import { TouchableOpacity, StyleSheet, ActivityIndicator } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useAppTheme } from '@/theme/ThemeProvider';
import { useFavorites, useToggleFavorite } from '@/modules/favorites/api/hooks';
import { useToastStore } from '@/shared/components/feedback/FeedbackToast';

interface FavoriteButtonProps {
  entityType: string;
  entityId: string;
  title?: string;
  subtitle?: string;
  size?: number;
}

export function FavoriteButton({
  entityType,
  entityId,
  title,
  subtitle,
  size = 24,
}: FavoriteButtonProps) {
  const { theme } = useAppTheme();
  const { data: favorites = [], isLoading } = useFavorites();
  const toggleMutation = useToggleFavorite();
  const showToast = useToastStore((s) => s.showToast);

  const isFavorited = favorites.some(
    (f) => f.entityType.toLowerCase() === entityType.toLowerCase() && f.entityId === entityId
  );

  const handleToggle = async () => {
    try {
      const res = await toggleMutation.mutateAsync({
        entityType,
        entityId,
        title,
        subtitle,
      });

      if (res.isFavorite) {
        showToast('Added to Favorites', 'success');
      } else {
        showToast('Removed from Favorites', 'info');
      }
    } catch {
      showToast('Failed to update favorite', 'error');
    }
  };

  return (
    <TouchableOpacity
      onPress={handleToggle}
      disabled={toggleMutation.isPending}
      style={styles.button}
      hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
    >
      {toggleMutation.isPending ? (
        <ActivityIndicator size="small" color={theme.colors.primary} />
      ) : (
        <Ionicons
          name={isFavorited ? 'star' : 'star-outline'}
          size={size}
          color={isFavorited ? '#F59E0B' : theme.colors.text + '80'}
        />
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    padding: 4,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
