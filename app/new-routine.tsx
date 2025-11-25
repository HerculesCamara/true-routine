import React from 'react';
import { StyleSheet, Alert } from 'react-native';
import { router, Stack } from 'expo-router';
import { ThemedView } from '@/components/themed-view';
import { RoutineForm } from '@/components/organisms/RoutineForm';
import { useRoutines } from '@/hooks/useRoutines';
import { Routine } from '@/types';

export default function NewRoutineScreen() {
  const { addRoutine } = useRoutines();

  const handleSave = async (routine: Omit<Routine, 'id'>) => {
    try {
      await addRoutine(routine);
      router.back();
    } catch (error) {
      Alert.alert('Erro', 'Não foi possível salvar a rotina');
    }
  };

  const handleCancel = () => {
    router.back();
  };

  return (
    <>
      <Stack.Screen options={{ title: 'Nova Rotina' }} />
      <ThemedView style={styles.container}>
        <RoutineForm onSave={handleSave} onCancel={handleCancel} />
      </ThemedView>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
