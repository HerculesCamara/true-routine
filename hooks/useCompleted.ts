import { useState, useEffect, useCallback } from 'react';
import { CompletedActivities } from '@/types';
import * as storage from '@/services/storage';

export function useCompleted() {
  const [completed, setCompleted] = useState<CompletedActivities>({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Carrega concluídos do storage ao inicializar
  useEffect(() => {
    loadCompletedFromStorage();
  }, []);

  const loadCompletedFromStorage = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await storage.loadCompleted();
      setCompleted(data);
    } catch (err) {
      setError('Erro ao carregar concluídos');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const toggleCompleted = useCallback(async (date: string, activityId: string) => {
    try {
      setError(null);
      await storage.toggleCompleted(date, activityId);

      setCompleted((prev) => {
        const newCompleted = { ...prev };

        if (!newCompleted[date]) {
          newCompleted[date] = [];
        }

        const index = newCompleted[date].indexOf(activityId);

        if (index === -1) {
          // Adiciona como concluído
          newCompleted[date] = [...newCompleted[date], activityId];
        } else {
          // Remove da lista de concluídos
          newCompleted[date] = newCompleted[date].filter((id) => id !== activityId);

          // Remove a chave da data se não houver mais atividades
          if (newCompleted[date].length === 0) {
            delete newCompleted[date];
          }
        }

        return newCompleted;
      });
    } catch (err) {
      setError('Erro ao alternar concluído');
      console.error(err);
      throw err;
    }
  }, []);

  const isCompleted = useCallback(
    (date: string, activityId: string): boolean => {
      return completed[date]?.includes(activityId) ?? false;
    },
    [completed]
  );

  const getCompletedByDate = useCallback(
    (date: string): string[] => {
      return completed[date] ?? [];
    },
    [completed]
  );

  const getCompletedCount = useCallback(
    (date: string): number => {
      return completed[date]?.length ?? 0;
    },
    [completed]
  );

  const clearCompletedByDate = useCallback(async (date: string) => {
    try {
      setError(null);
      const newCompleted = { ...completed };
      delete newCompleted[date];

      await storage.saveCompleted(newCompleted);
      setCompleted(newCompleted);
    } catch (err) {
      setError('Erro ao limpar concluídos');
      console.error(err);
      throw err;
    }
  }, [completed]);

  const refresh = useCallback(() => {
    loadCompletedFromStorage();
  }, []);

  return {
    completed,
    loading,
    error,
    toggleCompleted,
    isCompleted,
    getCompletedByDate,
    getCompletedCount,
    clearCompletedByDate,
    refresh,
  };
}
