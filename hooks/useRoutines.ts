import { useState, useEffect, useCallback } from 'react';
import { Routine } from '@/types';
import * as storage from '@/services/storage';

export function useRoutines() {
  const [routines, setRoutines] = useState<Routine[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Carrega rotinas do storage ao inicializar
  useEffect(() => {
    loadRoutinesFromStorage();
  }, []);

  const loadRoutinesFromStorage = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await storage.loadRoutines();
      setRoutines(data);
    } catch (err) {
      setError('Erro ao carregar rotinas');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const addRoutine = useCallback(async (routine: Omit<Routine, 'id'>) => {
    try {
      setError(null);
      const newRoutine: Routine = {
        ...routine,
        id: `routine_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      };

      await storage.addRoutine(newRoutine);
      setRoutines((prev) => [...prev, newRoutine]);

      return newRoutine;
    } catch (err) {
      setError('Erro ao adicionar rotina');
      console.error(err);
      throw err;
    }
  }, []);

  const updateRoutine = useCallback(async (id: string, updatedData: Partial<Routine>) => {
    try {
      setError(null);
      await storage.updateRoutine(id, updatedData);

      setRoutines((prev) =>
        prev.map((routine) =>
          routine.id === id ? { ...routine, ...updatedData } : routine
        )
      );
    } catch (err) {
      setError('Erro ao atualizar rotina');
      console.error(err);
      throw err;
    }
  }, []);

  const deleteRoutine = useCallback(async (id: string) => {
    try {
      setError(null);
      await storage.deleteRoutine(id);
      setRoutines((prev) => prev.filter((routine) => routine.id !== id));
    } catch (err) {
      setError('Erro ao deletar rotina');
      console.error(err);
      throw err;
    }
  }, []);

  const toggleRoutineActive = useCallback(async (id: string) => {
    try {
      setError(null);
      const routine = routines.find((r) => r.id === id);
      if (!routine) throw new Error('Rotina não encontrada');

      const newActiveState = !routine.isActive;
      await storage.updateRoutine(id, { isActive: newActiveState });

      setRoutines((prev) =>
        prev.map((r) => (r.id === id ? { ...r, isActive: newActiveState } : r))
      );
    } catch (err) {
      setError('Erro ao ativar/desativar rotina');
      console.error(err);
      throw err;
    }
  }, [routines]);

  const getRoutineById = useCallback(
    (id: string): Routine | undefined => {
      return routines.find((r) => r.id === id);
    },
    [routines]
  );

  const getRoutinesByWeekDay = useCallback(
    (weekDay: number): Routine[] => {
      return routines.filter(
        (routine) => routine.isActive && routine.weekDays.includes(weekDay)
      );
    },
    [routines]
  );

  const refresh = useCallback(() => {
    loadRoutinesFromStorage();
  }, []);

  return {
    routines,
    loading,
    error,
    addRoutine,
    updateRoutine,
    deleteRoutine,
    toggleRoutineActive,
    getRoutineById,
    getRoutinesByWeekDay,
    refresh,
  };
}
