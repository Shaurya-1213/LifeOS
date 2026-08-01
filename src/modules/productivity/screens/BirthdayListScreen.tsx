import React from 'react';
import { View, StyleSheet, ActivityIndicator, ScrollView } from 'react-native';
import { RootLayout } from '@/shared/components/RootLayout';
import { useAppTheme } from '@/theme/ThemeProvider';
import { useProductivity } from '../hooks/useProductivity';
import { BirthdayCard } from '../components/BirthdayCard';
import { SectionHeader } from '../components/SectionHeader';

export function BirthdayListScreen() {
  const { theme } = useAppTheme();
  const { useBirthdays } = useProductivity();
  const { data: birthdays, isLoading } = useBirthdays();

  if (isLoading || !birthdays) {
    return (
      <RootLayout scrollable>
        <View style={styles.center}>
          <ActivityIndicator size="large" color={theme.colors.primary} />
        </View>
      </RootLayout>
    );
  }

  // Sort birthdays by days left until next birthday
  const sortedBirthdays = [...birthdays].sort((a, b) => {
    const today = new Date();
    
    const getDaysLeft = (dobString: string) => {
      const dob = new Date(dobString);
      let nextBday = new Date(today.getFullYear(), dob.getMonth(), dob.getDate());
      if (today > nextBday) nextBday.setFullYear(today.getFullYear() + 1);
      return Math.ceil((nextBday.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
    };

    return getDaysLeft(a.dateOfBirth) - getDaysLeft(b.dateOfBirth);
  });

  return (
    <RootLayout scrollable>
      <ScrollView>
        <SectionHeader title="Birthdays" actionTitle="Add" />
        <View style={styles.container}>
          {sortedBirthdays.map(birthday => (
            <BirthdayCard
              key={birthday._id}
              name={birthday.name}
              relationship={birthday.relationship}
              dateOfBirth={new Date(birthday.dateOfBirth)}
              photo={birthday.photo}
              favorite={birthday.favorite}
            />
          ))}
        </View>
      </ScrollView>
    </RootLayout>
  );
}

const styles = StyleSheet.create({
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    minHeight: 400
  },
  container: {
    paddingHorizontal: 16,
  }
});
