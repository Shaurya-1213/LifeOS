import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { useAppTheme } from '@/theme/ThemeProvider';

interface BirthdayCardProps {
  name: string;
  dateOfBirth: Date;
  relationship: string;
  photo?: string;
  favorite: boolean;
  onPress?: () => void;
}

export const BirthdayCard: React.FC<BirthdayCardProps> = ({ name, dateOfBirth, relationship, photo, favorite, onPress }) => {
  const { theme } = useAppTheme();
  
  const today = new Date();
  const dob = new Date(dateOfBirth);
  let nextBirthday = new Date(today.getFullYear(), dob.getMonth(), dob.getDate());
  if (today > nextBirthday) {
    nextBirthday.setFullYear(today.getFullYear() + 1);
  }
  const daysUntil = Math.ceil((nextBirthday.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
  const turningAge = nextBirthday.getFullYear() - dob.getFullYear();

  return (
    <TouchableOpacity style={[styles.card, { backgroundColor: theme.colors.card, borderColor: theme.colors.border }]} onPress={onPress}>
      <View style={styles.photoContainer}>
        {photo ? (
          <Image source={{ uri: photo }} style={styles.photo} />
        ) : (
          <View style={[styles.photo, { backgroundColor: theme.colors.primary + '20', justifyContent: 'center', alignItems: 'center' }]}>
            <Text style={{ fontSize: 24, color: theme.colors.primary }}>{name.charAt(0)}</Text>
          </View>
        )}
        {favorite && (
          <View style={[styles.favoriteBadge, { backgroundColor: theme.colors.card }]}>
            <MaterialIcons name="star" size={16} color="#FFD700" />
          </View>
        )}
      </View>
      <View style={styles.content}>
        <Text style={[styles.name, { color: theme.colors.text }]}>{name}</Text>
        <Text style={[styles.relationship, { color: theme.colors.text + '80' }]}>{relationship}</Text>
        <Text style={[styles.age, { color: theme.colors.primary }]}>Turning {turningAge}</Text>
      </View>
      <View style={styles.countdownContainer}>
        <Text style={[styles.days, { color: theme.colors.text }]}>{daysUntil}</Text>
        <Text style={[styles.daysLabel, { color: theme.colors.text + '80' }]}>days left</Text>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    padding: 16,
    borderRadius: 16,
    borderWidth: 1,
    marginBottom: 12,
    alignItems: 'center',
  },
  photoContainer: {
    marginRight: 16,
    position: 'relative',
  },
  photo: {
    width: 56,
    height: 56,
    borderRadius: 28,
  },
  favoriteBadge: {
    position: 'absolute',
    bottom: -4,
    right: -4,
    borderRadius: 10,
    padding: 2,
  },
  content: {
    flex: 1,
  },
  name: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  relationship: {
    fontSize: 14,
    marginBottom: 4,
  },
  age: {
    fontSize: 14,
    fontWeight: '500',
  },
  countdownContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#00000005',
    padding: 12,
    borderRadius: 12,
  },
  days: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  daysLabel: {
    fontSize: 12,
  }
});
