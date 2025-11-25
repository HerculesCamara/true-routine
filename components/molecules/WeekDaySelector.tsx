import React from 'react';
import { View, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { ThemedText } from '@/components/themed-text';
import { getWeekDaysShort, formatDateDisplay, isSameDay, getToday } from '@/utils/dateHelpers';
import { useColorScheme } from '@/hooks/use-color-scheme';

interface WeekDaySelectorProps {
  selectedDate: Date;
  onSelectDate: (date: Date) => void;
  weekDates: Date[]; // Array com 7 datas (Dom-Sáb)
}

export function WeekDaySelector({
  selectedDate,
  onSelectDate,
  weekDates,
}: WeekDaySelectorProps) {
  const colorScheme = useColorScheme();
  const weekDays = getWeekDaysShort();
  const isDark = colorScheme === 'dark';
  const today = getToday();

  return (
    <View style={styles.container}>
      <ThemedText style={styles.dateDisplay}>
        {formatDateDisplay(selectedDate)}
      </ThemedText>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {weekDates.map((date, index) => {
          const isSelected = isSameDay(date, selectedDate);
          const isToday = isSameDay(date, today);

          return (
            <TouchableOpacity
              key={index}
              onPress={() => onSelectDate(date)}
              style={[
                styles.dayCard,
                {
                  backgroundColor: isSelected
                    ? '#007AFF'
                    : isDark
                    ? '#2C2C2E'
                    : '#F2F2F7',
                  borderColor: isToday && !isSelected ? '#FF9500' : 'transparent',
                  borderWidth: isToday && !isSelected ? 2 : 0,
                },
              ]}
              activeOpacity={0.7}
            >
              <ThemedText
                style={[
                  styles.dayName,
                  {
                    color: isSelected
                      ? '#FFFFFF'
                      : isToday
                      ? '#FF9500'
                      : isDark
                      ? '#AAAAAA'
                      : '#666666',
                  },
                ]}
              >
                {weekDays[index]}
              </ThemedText>

              <ThemedText
                style={[
                  styles.dayNumber,
                  {
                    color: isSelected
                      ? '#FFFFFF'
                      : isDark
                      ? '#FFFFFF'
                      : '#000000',
                  },
                ]}
              >
                {date.getDate()}
              </ThemedText>
            </TouchableOpacity>
          );
        })}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: 12,
  },
  dateDisplay: {
    fontSize: 16,
    fontWeight: '600',
    textAlign: 'center',
  },
  scrollContent: {
    gap: 8,
    paddingHorizontal: 4,
  },
  dayCard: {
    width: 60,
    paddingVertical: 12,
    borderRadius: 12,
    alignItems: 'center',
    gap: 4,
  },
  dayName: {
    fontSize: 12,
    fontWeight: '500',
  },
  dayNumber: {
    fontSize: 18,
    fontWeight: '700',
  },
});
