import { useState, useEffect, useCallback } from 'react';
import { Event } from '@/types';
import * as storage from '@/services/storage';

export function useEvents() {
  const [events, setEvents] = useState<Event[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Carrega eventos do storage ao inicializar
  useEffect(() => {
    loadEventsFromStorage();
  }, []);

  const loadEventsFromStorage = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await storage.loadEvents();
      setEvents(data);
    } catch (err) {
      setError('Erro ao carregar eventos');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const addEvent = useCallback(async (event: Omit<Event, 'id'>) => {
    try {
      setError(null);
      const newEvent: Event = {
        ...event,
        id: `event_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      };

      await storage.addEvent(newEvent);
      setEvents((prev) => [...prev, newEvent]);

      return newEvent;
    } catch (err) {
      setError('Erro ao adicionar evento');
      console.error(err);
      throw err;
    }
  }, []);

  const updateEvent = useCallback(async (id: string, updatedData: Partial<Event>) => {
    try {
      setError(null);
      await storage.updateEvent(id, updatedData);

      setEvents((prev) =>
        prev.map((event) =>
          event.id === id ? { ...event, ...updatedData } : event
        )
      );
    } catch (err) {
      setError('Erro ao atualizar evento');
      console.error(err);
      throw err;
    }
  }, []);

  const deleteEvent = useCallback(async (id: string) => {
    try {
      setError(null);
      await storage.deleteEvent(id);
      setEvents((prev) => prev.filter((event) => event.id !== id));
    } catch (err) {
      setError('Erro ao deletar evento');
      console.error(err);
      throw err;
    }
  }, []);

  const getEventById = useCallback(
    (id: string): Event | undefined => {
      return events.find((e) => e.id === id);
    },
    [events]
  );

  const getEventsByDate = useCallback(
    (date: string): Event[] => {
      return events.filter((event) => event.date === date);
    },
    [events]
  );

  const getEventsInRange = useCallback(
    (startDate: string, endDate: string): Event[] => {
      return events.filter(
        (event) => event.date >= startDate && event.date <= endDate
      );
    },
    [events]
  );

  const refresh = useCallback(() => {
    loadEventsFromStorage();
  }, []);

  return {
    events,
    loading,
    error,
    addEvent,
    updateEvent,
    deleteEvent,
    getEventById,
    getEventsByDate,
    getEventsInRange,
    refresh,
  };
}
