import React from 'react';
import { StyleSheet, Alert, TouchableOpacity } from 'react-native';
import { router, Stack, useLocalSearchParams } from 'expo-router';
import { ThemedView } from '@/components/themed-view';
import { ThemedText } from '@/components/themed-text';
import { RoutineForm } from '@/components/organisms/RoutineForm';
import { useRoutines } from '@/hooks/useRoutines';
import { Routine } from '@/types';

export default function EditRoutineScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { getRoutineById, updateRoutine, deleteRoutine } = useRoutines();

  const routine = getRoutineById(id!);

  const handleSave = async (updatedRoutine: Omit<Routine, 'id'>) => {
    try {
      await updateRoutine(id!, updatedRoutine);
      router.back();
    } catch (error) {
      Alert.alert('Erro', 'Não foi possível atualizar a rotina');
    }
  };

  const handleCancel = () => {
    router.back();
  };

  const handleDelete = () => {
    Alert.alert(
      'Confirmar exclusão',
      'Deseja realmente excluir esta rotina?',
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Excluir',
          style: 'destructive',
          onPress: async () => {
            try {
              await deleteRoutine(id!);
              router.back();
            } catch (error) {
              Alert.alert('Erro', 'Não foi possível excluir a rotina');
            }
          },
        },
      ]
    );
  };

  if (!routine) {
    return (
      <>
        <Stack.Screen options={{ title: 'Rotina não encontrada' }} />
        <ThemedView style={styles.container}>
          <ThemedView style={styles.notFound}>
            <ThemedText>Rotina não encontrada</ThemedText>
          </ThemedView>
        </ThemedView>
      </>
    );
  }

  return (
    <>
      <Stack.Screen
        options={{
          title: 'Editar Rotina',
          headerRight: () => (
            <TouchableOpacity onPress={handleDelete}>
              <ThemedText style={{ color: '#FF3B30', fontWeight: '600' }}>
                Excluir
              </ThemedText>
            </TouchableOpacity>
          ),
        }}
      />
      <ThemedView style={styles.container}>
        <RoutineForm
          initialData={routine}
          onSave={handleSave}
          onCancel={handleCancel}
        />
      </ThemedView>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  notFound: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
