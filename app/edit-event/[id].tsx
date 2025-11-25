import React from 'react';
import { StyleSheet, Alert, TouchableOpacity } from 'react-native';
import { router, Stack, useLocalSearchParams } from 'expo-router';
import { ThemedView } from '@/components/themed-view';
import { ThemedText } from '@/components/themed-text';
import { EventForm } from '@/components/organisms/EventForm';
import { useEvents } from '@/hooks/useEvents';
import { Event } from '@/types';

export default function EditEventScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { getEventById, updateEvent, deleteEvent } = useEvents();

  const event = getEventById(id!);

  const handleSave = async (updatedEvent: Omit<Event, 'id'>) => {
    try {
      await updateEvent(id!, updatedEvent);
      router.back();
    } catch (error) {
      Alert.alert('Erro', 'Não foi possível atualizar o evento');
    }
  };

  const handleCancel = () => {
    router.back();
  };

  const handleDelete = () => {
    Alert.alert(
      'Confirmar exclusão',
      'Deseja realmente excluir este evento?',
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Excluir',
          style: 'destructive',
          onPress: async () => {
            try {
              await deleteEvent(id!);
              router.back();
            } catch (error) {
              Alert.alert('Erro', 'Não foi possível excluir o evento');
            }
          },
        },
      ]
    );
  };

  if (!event) {
    return (
      <>
        <Stack.Screen options={{ title: 'Evento não encontrado' }} />
        <ThemedView style={styles.container}>
          <ThemedView style={styles.notFound}>
            <ThemedText>Evento não encontrado</ThemedText>
          </ThemedView>
        </ThemedView>
      </>
    );
  }

  return (
    <>
      <Stack.Screen
        options={{
          title: 'Editar Evento',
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
        <EventForm
          initialData={event}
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
