import React, { useState, useMemo, useCallback } from 'react';
import { StyleSheet, View, ScrollView, TouchableOpacity } from 'react-native';
import { Calendar, DateData } from 'react-native-calendars';
import { router, useFocusEffect } from 'expo-router';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { ActivityCard } from '@/components/molecules/ActivityCard';
import { FloatingActionButton } from '@/components/molecules/FloatingActionButton';
import { useEvents } from '@/hooks/useEvents';
import { useCompleted } from '@/hooks/useCompleted';
import { formatDate, formatDateDisplay } from '@/utils/dateHelpers';
import { compareTime } from '@/utils/timeHelpers';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { Activity } from '@/types';

export default function CalendarScreen() {
  const colorScheme = useColorScheme();
  const [selectedDate, setSelectedDate] = useState(formatDate(new Date()));

  const { events, refresh: refreshEvents } = useEvents();
  const { toggleCompleted, isCompleted, refresh: refreshCompleted } = useCompleted();

  const isDark = colorScheme === 'dark';

  // Recarrega dados quando a tela recebe foco
  useFocusEffect(
    useCallback(() => {
      refreshEvents();
      refreshCompleted();
    }, [])
  );

  // Marca dias que têm eventos no calendário
  const markedDates = useMemo(() => {
    const marked: any = {};

    events.forEach((event) => {
      if (!marked[event.date]) {
        marked[event.date] = {
          marked: true,
          dotColor: event.color,
        };
      }
    });

    // Adiciona seleção do dia atual
    marked[selectedDate] = {
      ...marked[selectedDate],
      selected: true,
      selectedColor: '#007AFF',
    };

    return marked;
  }, [events, selectedDate]);

  // Eventos do dia selecionado, convertidos para Activity
  const selectedDayEvents = useMemo(() => {
    const dayEvents = events.filter((event) => event.date === selectedDate);

    const activities: Activity[] = dayEvents.map((event) => ({
      id: event.id,
      name: event.name,
      startTime: event.startTime,
      endTime: event.endTime,
      type: 'event',
      isCompleted: isCompleted(selectedDate, event.id),
      isCurrent: false,
      color: event.color,
    }));

    // Ordena por horário
    activities.sort((a, b) => compareTime(a.startTime, b.startTime));

    return activities;
  }, [events, selectedDate, isCompleted]);

  const handleDayPress = (day: DateData) => {
    setSelectedDate(day.dateString);
  };

  const handleToggleComplete = async (activityId: string) => {
    await toggleCompleted(selectedDate, activityId);
    refreshCompleted();
  };

  const handleEditEvent = (id: string) => {
    router.push(`/edit-event/${id}`);
  };

  const handleNewRoutine = () => {
    router.push('/new-routine');
  };

  const handleNewEvent = () => {
    router.push('/new-event');
  };

  return (
    <ThemedView style={styles.container}>
      {/* Calendário */}
      <Calendar
        current={selectedDate}
        onDayPress={handleDayPress}
        markedDates={markedDates}
        theme={{
          backgroundColor: isDark ? '#000000' : '#FFFFFF',
          calendarBackground: isDark ? '#000000' : '#FFFFFF',
          textSectionTitleColor: isDark ? '#AAAAAA' : '#666666',
          selectedDayBackgroundColor: '#007AFF',
          selectedDayTextColor: '#FFFFFF',
          todayTextColor: '#007AFF',
          dayTextColor: isDark ? '#FFFFFF' : '#000000',
          textDisabledColor: isDark ? '#3A3A3C' : '#D1D1D6',
          dotColor: '#007AFF',
          selectedDotColor: '#FFFFFF',
          arrowColor: '#007AFF',
          monthTextColor: isDark ? '#FFFFFF' : '#000000',
          textMonthFontWeight: 'bold',
          textDayFontSize: 16,
          textMonthFontSize: 18,
        }}
      />

      {/* Lista de Eventos do Dia */}
      <View style={styles.eventsSection}>
        <ThemedText style={styles.sectionTitle}>
          {formatDateDisplay(new Date(selectedDate + 'T00:00:00'))}
        </ThemedText>

        {selectedDayEvents.length === 0 ? (
          <View style={styles.emptyContainer}>
            <ThemedText style={styles.emptyText}>
              Nenhum evento neste dia
            </ThemedText>
            <ThemedText style={styles.emptySubtext}>
              Toque no botão + para adicionar
            </ThemedText>
          </View>
        ) : (
          <ScrollView
            style={styles.eventsList}
            showsVerticalScrollIndicator={false}
          >
            {selectedDayEvents.map((activity) => (
              <ActivityCard
                key={activity.id}
                activity={activity}
                onToggleComplete={() => handleToggleComplete(activity.id)}
                onPress={() => handleEditEvent(activity.id)}
              />
            ))}
          </ScrollView>
        )}
      </View>

      {/* Botão Flutuante */}
      <FloatingActionButton
        onPressRoutine={handleNewRoutine}
        onPressEvent={handleNewEvent}
      />
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 60,
  },
  eventsSection: {
    flex: 1,
    padding: 16,
    gap: 12,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
  },
  eventsList: {
    flex: 1,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
  },
  emptyText: {
    fontSize: 16,
    fontWeight: '600',
    textAlign: 'center',
  },
  emptySubtext: {
    fontSize: 14,
    opacity: 0.6,
    textAlign: 'center',
  },
});
