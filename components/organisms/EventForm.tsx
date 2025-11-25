import React, { useState } from 'react';
import {
  View,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import DateTimePicker from '@react-native-community/datetimepicker';
import { ThemedText } from '@/components/themed-text';
import { TimePicker } from '@/components/atoms/TimePicker';
import { ColorPicker } from '@/components/atoms/ColorPicker';
import { Event } from '@/types';
import { getRandomColor } from '@/utils/colorHelpers';
import { formatDate, formatDateDisplay } from '@/utils/dateHelpers';
import { useColorScheme } from '@/hooks/use-color-scheme';

interface EventFormProps {
  initialData?: Event;
  onSave: (event: Omit<Event, 'id'>) => void;
  onCancel: () => void;
}

export function EventForm({ initialData, onSave, onCancel }: EventFormProps) {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';

  const initialDate = initialData?.date
    ? new Date(initialData.date + 'T00:00:00')
    : new Date();

  const [name, setName] = useState(initialData?.name ?? '');
  const [date, setDate] = useState(initialDate);
  const [startTime, setStartTime] = useState(initialData?.startTime ?? '09:00');
  const [endTime, setEndTime] = useState(initialData?.endTime ?? '10:00');
  const [color, setColor] = useState(initialData?.color ?? getRandomColor());
  const [showDatePicker, setShowDatePicker] = useState(false);

  const handleDateChange = (_event: any, selectedDate?: Date) => {
    setShowDatePicker(Platform.OS === 'ios');
    if (selectedDate) {
      setDate(selectedDate);
    }
  };

  const handleSave = () => {
    if (!name.trim()) {
      alert('Por favor, digite um nome para o evento');
      return;
    }

    onSave({
      name: name.trim(),
      date: formatDate(date),
      startTime,
      endTime,
      color,
    });
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={styles.container}
    >
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Nome */}
        <View style={styles.section}>
          <ThemedText style={styles.label}>Nome do Evento</ThemedText>
          <TextInput
            style={[
              styles.input,
              {
                backgroundColor: isDark ? '#2C2C2E' : '#F2F2F7',
                color: isDark ? '#FFFFFF' : '#000000',
              },
            ]}
            placeholder="Ex: Dentista, Reunião, Aniversário..."
            placeholderTextColor={isDark ? '#8E8E93' : '#999999'}
            value={name}
            onChangeText={setName}
          />
        </View>

        {/* Data */}
        <View style={styles.section}>
          <ThemedText style={styles.label}>Data</ThemedText>
          <TouchableOpacity
            onPress={() => setShowDatePicker(true)}
            style={[
              styles.dateButton,
              {
                backgroundColor: isDark ? '#2C2C2E' : '#F2F2F7',
              },
            ]}
          >
            <ThemedText style={styles.dateText}>
              {formatDateDisplay(date)} - {date.getFullYear()}
            </ThemedText>
          </TouchableOpacity>

          {showDatePicker && (
            <DateTimePicker
              value={date}
              mode="date"
              display={Platform.OS === 'ios' ? 'spinner' : 'default'}
              onChange={handleDateChange}
              themeVariant={colorScheme}
            />
          )}
        </View>

        {/* Horários */}
        <View style={styles.section}>
          <ThemedText style={styles.label}>Horários</ThemedText>
          <View style={styles.timeRow}>
            <TimePicker
              label="Início"
              value={startTime}
              onChange={setStartTime}
            />
            <TimePicker label="Fim" value={endTime} onChange={setEndTime} />
          </View>
        </View>

        {/* Cor */}
        <View style={styles.section}>
          <ThemedText style={styles.label}>Cor</ThemedText>
          <ColorPicker selectedColor={color} onSelectColor={setColor} />
        </View>
      </ScrollView>

      {/* Botões */}
      <View style={styles.buttonContainer}>
        <TouchableOpacity
          style={[
            styles.button,
            styles.cancelButton,
            { backgroundColor: isDark ? '#3A3A3C' : '#E5E5EA' },
          ]}
          onPress={onCancel}
        >
          <ThemedText style={styles.buttonText}>Cancelar</ThemedText>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.button, styles.saveButton]}
          onPress={handleSave}
        >
          <ThemedText style={styles.saveButtonText}>Salvar</ThemedText>
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    padding: 20,
    gap: 24,
  },
  section: {
    gap: 12,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
  },
  input: {
    borderRadius: 12,
    padding: 16,
    fontSize: 16,
  },
  dateButton: {
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
  },
  dateText: {
    fontSize: 16,
    fontWeight: '600',
  },
  timeRow: {
    flexDirection: 'row',
    gap: 12,
  },
  buttonContainer: {
    flexDirection: 'row',
    padding: 20,
    gap: 12,
    borderTopWidth: 1,
    borderTopColor: '#E5E5EA',
  },
  button: {
    flex: 1,
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  cancelButton: {},
  saveButton: {
    backgroundColor: '#007AFF',
  },
  buttonText: {
    fontSize: 16,
    fontWeight: '600',
  },
  saveButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFFFFF',
  },
});
