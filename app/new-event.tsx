import React from 'react';
import { StyleSheet, Alert } from 'react-native';
import { router, Stack } from 'expo-router';
import { ThemedView } from '@/components/themed-view';
import { EventForm } from '@/components/organisms/EventForm';
import { useEvents } from '@/hooks/useEvents';
import { Event } from '@/types';

export default function NewEventScreen() {
  const { addEvent } = useEvents();

  const handleSave = async (event: Omit<Event, 'id'>) => {
    try {
      await addEvent(event);
      router.back();
    } catch (error) {
      Alert.alert('Erro', 'Não foi possível salvar o evento');
    }
  };

  const handleCancel = () => {
    router.back();
  };

  return (
    <>
      <Stack.Screen options={{ title: 'Novo Evento' }} />
      <ThemedView style={styles.container}>
        <EventForm onSave={handleSave} onCancel={handleCancel} />
      </ThemedView>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
