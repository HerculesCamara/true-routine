import { FloatingActionButton } from '@/components/molecules/FloatingActionButton';
import { WeekDaySelector } from '@/components/molecules/WeekDaySelector';
import { ActivityList } from '@/components/organisms/ActivityList';
import { useActivitiesForDay } from '@/hooks/useActivitiesForDay';
import { useCompleted } from '@/hooks/useCompleted';
import { useEvents } from '@/hooks/useEvents';
import { useRoutines } from '@/hooks/useRoutines';
import { formatDate, getToday, getWeekDates } from '@/utils/dateHelpers';
import { router, useFocusEffect } from 'expo-router';
import React, { useCallback, useEffect, useState } from 'react';
import { Alert, StyleSheet, View } from 'react-native';

export default function RoutineScreen() {
  const [selectedDate, setSelectedDate] = useState<Date>(getToday());
  const [weekDates, setWeekDates] = useState<Date[]>(getWeekDates());

  const { activities, refresh } = useActivitiesForDay(selectedDate);
  const { toggleCompleted } = useCompleted();
  const { deleteRoutine } = useRoutines();
  const { deleteEvent } = useEvents();

  // Recarrega dados quando a tela recebe foco
  useFocusEffect(
    useCallback(() => {
      refresh();
    }, [])
  );

  // Atualiza as datas da semana quando selectedDate muda
  useEffect(() => {
    setWeekDates(getWeekDates(selectedDate));
  }, [selectedDate]);

  const handleToggleComplete = async (activityId: string) => {
    const dateString = formatDate(selectedDate);
    await toggleCompleted(dateString, activityId);
    refresh();
  };

  const handleEditActivity = (id: string, type: 'routine' | 'event') => {
    if (type === 'routine') {
      router.push(`/edit-routine/${id}`);
    } else {
      router.push(`/edit-event/${id}`);
    }
  };

  const handleDeleteActivity = (id: string, type: 'routine' | 'event') => {
    Alert.alert(
      'Confirmar exclusão',
      `Deseja realmente excluir ${type === 'routine' ? 'esta rotina' : 'este evento'}?`,
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Excluir',
          style: 'destructive',
          onPress: async () => {
            try {
              if (type === 'routine') {
                await deleteRoutine(id);
              } else {
                await deleteEvent(id);
              }
            } catch (error) {
              Alert.alert('Erro', 'Não foi possível excluir');
            }
          },
        },
      ]
    );
  };

  const handleNewRoutine = () => {
    router.push('/new-routine');
  };

  const handleNewEvent = () => {
    router.push('/new-event');
  };

  return (
    <View style={styles.container}>
      {/* Seletor de Dias da Semana */}
      <WeekDaySelector
        selectedDate={selectedDate}
        onSelectDate={setSelectedDate}
        weekDates={weekDates}
      />

      {/* Lista de Atividades */}
      <ActivityList
        activities={activities}
        onToggleComplete={handleToggleComplete}
        onEditActivity={handleEditActivity}
        onDeleteActivity={handleDeleteActivity}
      />

      {/* Botão Flutuante */}
      <FloatingActionButton
        onPressRoutine={handleNewRoutine}
        onPressEvent={handleNewEvent}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    paddingTop: 60, // Espaço para status bar
  },
});
