import React from 'react';
import { View, TouchableOpacity, StyleSheet } from 'react-native';
import { ThemedText } from '@/components/themed-text';
import { getWeekDaysShort } from '@/utils/dateHelpers';
import { useColorScheme } from '@/hooks/use-color-scheme';

interface WeekDayPickerProps {
  selectedDays: number[]; // [0, 1, 2, ...] (0=Dom, 6=Sáb)
  onToggleDay: (day: number) => void;
}

export function WeekDayPicker({ selectedDays, onToggleDay }: WeekDayPickerProps) {
  const colorScheme = useColorScheme();
  const weekDays = getWeekDaysShort();
  const isDark = colorScheme === 'dark';

  return (
    <View style={styles.container}>
      {weekDays.map((dayName, index) => {
        const isSelected = selectedDays.includes(index);

        return (
          <TouchableOpacity
            key={index}
            onPress={() => onToggleDay(index)}
            style={[
              styles.dayButton,
              {
                backgroundColor: isSelected
                  ? '#007AFF'
                  : isDark
                  ? '#2C2C2E'
                  : '#F2F2F7',
                borderColor: isSelected ? '#007AFF' : isDark ? '#3A3A3C' : '#E5E5EA',
              },
            ]}
            activeOpacity={0.7}
          >
            <ThemedText
              style={[
                styles.dayText,
                {
                  color: isSelected ? '#FFFFFF' : isDark ? '#FFFFFF' : '#000000',
                },
              ]}
            >
              {dayName}
            </ThemedText>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 8,
  },
  dayButton: {
    flex: 1,
    aspectRatio: 1,
    borderRadius: 20,
    borderWidth: 1.5,
    justifyContent: 'center',
    alignItems: 'center',
  },
  dayText: {
    fontSize: 12,
    fontWeight: '600',
  },
});
