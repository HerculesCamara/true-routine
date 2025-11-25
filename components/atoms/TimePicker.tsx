import React, { useState } from 'react';
import { View, StyleSheet, Platform, TouchableOpacity } from 'react-native';
import DateTimePicker from '@react-native-community/datetimepicker';
import { ThemedText } from '@/components/themed-text';
import { parseTime, formatTime } from '@/utils/timeHelpers';
import { useColorScheme } from '@/hooks/use-color-scheme';

interface TimePickerProps {
  value: string; // "HH:mm"
  onChange: (time: string) => void;
  label: string;
}

export function TimePicker({ value, onChange, label }: TimePickerProps) {
  const colorScheme = useColorScheme();
  const [show, setShow] = useState(false);

  const { hours, minutes } = parseTime(value);
  const date = new Date();
  date.setHours(hours);
  date.setMinutes(minutes);

  const handleChange = (_event: any, selectedDate?: Date) => {
    if (Platform.OS === 'android') {
      setShow(false);
    }

    if (selectedDate) {
      const newTime = formatTime(selectedDate.getHours(), selectedDate.getMinutes());
      onChange(newTime);
    }
  };

  const showPicker = () => {
    setShow(true);
  };

  const hidePicker = () => {
    setShow(false);
  };

  return (
    <View style={styles.container}>
      <ThemedText style={styles.label}>{label}</ThemedText>

      <TouchableOpacity onPress={showPicker} style={styles.timeButton}>
        <ThemedText style={styles.timeText}>{value}</ThemedText>
      </TouchableOpacity>

      {show && (
        <>
          {Platform.OS === 'ios' && (
            <TouchableOpacity
              style={styles.overlay}
              onPress={hidePicker}
              activeOpacity={1}
            />
          )}

          <DateTimePicker
            value={date}
            mode="time"
            is24Hour={true}
            display={Platform.OS === 'ios' ? 'spinner' : 'default'}
            onChange={handleChange}
            themeVariant={colorScheme}
          />
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: 8,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
  },
  timeButton: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    padding: 12,
    alignItems: 'center',
  },
  timeText: {
    fontSize: 18,
    fontWeight: '600',
  },
  overlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    zIndex: 999,
  },
});
