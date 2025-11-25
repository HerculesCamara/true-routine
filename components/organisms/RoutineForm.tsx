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
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { TimePicker } from '@/components/atoms/TimePicker';
import { WeekDayPicker } from '@/components/atoms/WeekDayPicker';
import { ColorPicker } from '@/components/atoms/ColorPicker';
import { Routine } from '@/types';
import { getRandomColor } from '@/utils/colorHelpers';
import { useColorScheme } from '@/hooks/use-color-scheme';

interface RoutineFormProps {
  initialData?: Routine;
  onSave: (routine: Omit<Routine, 'id'>) => void;
  onCancel: () => void;
}

export function RoutineForm({ initialData, onSave, onCancel }: RoutineFormProps) {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';

  const [name, setName] = useState(initialData?.name ?? '');
  const [startTime, setStartTime] = useState(initialData?.startTime ?? '09:00');
  const [endTime, setEndTime] = useState(initialData?.endTime ?? '10:00');
  const [weekDays, setWeekDays] = useState<number[]>(initialData?.weekDays ?? []);
  const [color, setColor] = useState(initialData?.color ?? getRandomColor());

  const toggleWeekDay = (day: number) => {
    setWeekDays((prev) =>
      prev.includes(day) ? prev.filter((d) => d !== day) : [...prev, day].sort()
    );
  };

  const handleSave = () => {
    if (!name.trim()) {
      alert('Por favor, digite um nome para a rotina');
      return;
    }

    if (weekDays.length === 0) {
      alert('Por favor, selecione pelo menos um dia da semana');
      return;
    }

    onSave({
      name: name.trim(),
      startTime,
      endTime,
      weekDays,
      color,
      isActive: initialData?.isActive ?? true,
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
          <ThemedText style={styles.label}>Nome da Rotina</ThemedText>
          <TextInput
            style={[
              styles.input,
              {
                backgroundColor: isDark ? '#2C2C2E' : '#F2F2F7',
                color: isDark ? '#FFFFFF' : '#000000',
              },
            ]}
            placeholder="Ex: Academia, Estudar, Trabalho..."
            placeholderTextColor={isDark ? '#8E8E93' : '#999999'}
            value={name}
            onChangeText={setName}
          />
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

        {/* Dias da Semana */}
        <View style={styles.section}>
          <ThemedText style={styles.label}>Dias da Semana</ThemedText>
          <WeekDayPicker selectedDays={weekDays} onToggleDay={toggleWeekDay} />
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
