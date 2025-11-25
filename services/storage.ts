import AsyncStorage from '@react-native-async-storage/async-storage';
import { Routine, Event, CompletedActivities } from '@/types';

// Chaves do AsyncStorage
const STORAGE_KEYS = {
  ROUTINES: '@routines',
  EVENTS: '@events',
  COMPLETED: '@completed',
} as const;

/**
 * ROUTINES - Funções para gerenciar rotinas
 */

export async function saveRoutines(routines: Routine[]): Promise<void> {
  try {
    const jsonValue = JSON.stringify(routines);
    await AsyncStorage.setItem(STORAGE_KEYS.ROUTINES, jsonValue);
  } catch (error) {
    console.error('Erro ao salvar rotinas:', error);
    throw error;
  }
}

export async function loadRoutines(): Promise<Routine[]> {
  try {
    const jsonValue = await AsyncStorage.getItem(STORAGE_KEYS.ROUTINES);
    return jsonValue != null ? JSON.parse(jsonValue) : [];
  } catch (error) {
    console.error('Erro ao carregar rotinas:', error);
    return [];
  }
}

export async function addRoutine(routine: Routine): Promise<void> {
  try {
    const routines = await loadRoutines();
    routines.push(routine);
    await saveRoutines(routines);
  } catch (error) {
    console.error('Erro ao adicionar rotina:', error);
    throw error;
  }
}

export async function updateRoutine(id: string, updatedRoutine: Partial<Routine>): Promise<void> {
  try {
    const routines = await loadRoutines();
    const index = routines.findIndex((r) => r.id === id);

    if (index === -1) {
      throw new Error(`Rotina com id ${id} não encontrada`);
    }

    routines[index] = { ...routines[index], ...updatedRoutine };
    await saveRoutines(routines);
  } catch (error) {
    console.error('Erro ao atualizar rotina:', error);
    throw error;
  }
}

export async function deleteRoutine(id: string): Promise<void> {
  try {
    const routines = await loadRoutines();
    const filtered = routines.filter((r) => r.id !== id);
    await saveRoutines(filtered);
  } catch (error) {
    console.error('Erro ao deletar rotina:', error);
    throw error;
  }
}

/**
 * EVENTS - Funções para gerenciar eventos
 */

export async function saveEvents(events: Event[]): Promise<void> {
  try {
    const jsonValue = JSON.stringify(events);
    await AsyncStorage.setItem(STORAGE_KEYS.EVENTS, jsonValue);
  } catch (error) {
    console.error('Erro ao salvar eventos:', error);
    throw error;
  }
}

export async function loadEvents(): Promise<Event[]> {
  try {
    const jsonValue = await AsyncStorage.getItem(STORAGE_KEYS.EVENTS);
    return jsonValue != null ? JSON.parse(jsonValue) : [];
  } catch (error) {
    console.error('Erro ao carregar eventos:', error);
    return [];
  }
}

export async function addEvent(event: Event): Promise<void> {
  try {
    const events = await loadEvents();
    events.push(event);
    await saveEvents(events);
  } catch (error) {
    console.error('Erro ao adicionar evento:', error);
    throw error;
  }
}

export async function updateEvent(id: string, updatedEvent: Partial<Event>): Promise<void> {
  try {
    const events = await loadEvents();
    const index = events.findIndex((e) => e.id === id);

    if (index === -1) {
      throw new Error(`Evento com id ${id} não encontrado`);
    }

    events[index] = { ...events[index], ...updatedEvent };
    await saveEvents(events);
  } catch (error) {
    console.error('Erro ao atualizar evento:', error);
    throw error;
  }
}

export async function deleteEvent(id: string): Promise<void> {
  try {
    const events = await loadEvents();
    const filtered = events.filter((e) => e.id !== id);
    await saveEvents(filtered);
  } catch (error) {
    console.error('Erro ao deletar evento:', error);
    throw error;
  }
}

/**
 * COMPLETED - Funções para gerenciar atividades concluídas
 */

export async function saveCompleted(completed: CompletedActivities): Promise<void> {
  try {
    const jsonValue = JSON.stringify(completed);
    await AsyncStorage.setItem(STORAGE_KEYS.COMPLETED, jsonValue);
  } catch (error) {
    console.error('Erro ao salvar concluídos:', error);
    throw error;
  }
}

export async function loadCompleted(): Promise<CompletedActivities> {
  try {
    const jsonValue = await AsyncStorage.getItem(STORAGE_KEYS.COMPLETED);
    return jsonValue != null ? JSON.parse(jsonValue) : {};
  } catch (error) {
    console.error('Erro ao carregar concluídos:', error);
    return {};
  }
}

export async function toggleCompleted(date: string, activityId: string): Promise<void> {
  try {
    const completed = await loadCompleted();

    if (!completed[date]) {
      completed[date] = [];
    }

    const index = completed[date].indexOf(activityId);

    if (index === -1) {
      // Adiciona como concluído
      completed[date].push(activityId);
    } else {
      // Remove da lista de concluídos
      completed[date].splice(index, 1);

      // Remove a chave da data se não houver mais atividades
      if (completed[date].length === 0) {
        delete completed[date];
      }
    }

    await saveCompleted(completed);
  } catch (error) {
    console.error('Erro ao alternar concluído:', error);
    throw error;
  }
}

export async function isCompleted(date: string, activityId: string): Promise<boolean> {
  try {
    const completed = await loadCompleted();
    return completed[date]?.includes(activityId) ?? false;
  } catch (error) {
    console.error('Erro ao verificar se está concluído:', error);
    return false;
  }
}

export async function getCompletedByDate(date: string): Promise<string[]> {
  try {
    const completed = await loadCompleted();
    return completed[date] ?? [];
  } catch (error) {
    console.error('Erro ao obter concluídos por data:', error);
    return [];
  }
}

/**
 * UTILITY - Funções utilitárias
 */

export async function clearAllData(): Promise<void> {
  try {
    await AsyncStorage.multiRemove([
      STORAGE_KEYS.ROUTINES,
      STORAGE_KEYS.EVENTS,
      STORAGE_KEYS.COMPLETED,
    ]);
  } catch (error) {
    console.error('Erro ao limpar todos os dados:', error);
    throw error;
  }
}

export async function exportData(): Promise<{
  routines: Routine[];
  events: Event[];
  completed: CompletedActivities;
}> {
  try {
    const [routines, events, completed] = await Promise.all([
      loadRoutines(),
      loadEvents(),
      loadCompleted(),
    ]);

    return { routines, events, completed };
  } catch (error) {
    console.error('Erro ao exportar dados:', error);
    throw error;
  }
}

export async function importData(data: {
  routines?: Routine[];
  events?: Event[];
  completed?: CompletedActivities;
}): Promise<void> {
  try {
    const promises = [];

    if (data.routines) {
      promises.push(saveRoutines(data.routines));
    }

    if (data.events) {
      promises.push(saveEvents(data.events));
    }

    if (data.completed) {
      promises.push(saveCompleted(data.completed));
    }

    await Promise.all(promises);
  } catch (error) {
    console.error('Erro ao importar dados:', error);
    throw error;
  }
}
