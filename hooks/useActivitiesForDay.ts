import { useMemo } from 'react';
import { Activity } from '@/types';
import { useRoutines } from './useRoutines';
import { useEvents } from './useEvents';
import { useCompleted } from './useCompleted';
import { formatDate, getWeekDay } from '@/utils/dateHelpers';
import { getCurrentTime, isTimeInRange, compareTime } from '@/utils/timeHelpers';

export function useActivitiesForDay(date: Date) {
  const { routines, refresh: refreshRoutines } = useRoutines();
  const { events, refresh: refreshEvents } = useEvents();
  const { isCompleted, refresh: refreshCompleted } = useCompleted();

  const refresh = () => {
    refreshRoutines();
    refreshEvents();
    refreshCompleted();
  };

  const dateString = formatDate(date);
  const weekDay = getWeekDay(date);

  // Combina rotinas + eventos para o dia selecionado
  const activities = useMemo(() => {
    const result: Activity[] = [];

    // Adiciona rotinas que acontecem nesse dia da semana
    routines.forEach((routine) => {
      if (routine.isActive && routine.weekDays.includes(weekDay)) {
        result.push({
          id: routine.id,
          name: routine.name,
          startTime: routine.startTime,
          endTime: routine.endTime,
          type: 'routine',
          isCompleted: isCompleted(dateString, routine.id),
          isCurrent: false, // será calculado depois
          color: routine.color,
        });
      }
    });

    // Adiciona eventos desse dia específico
    events.forEach((event) => {
      if (event.date === dateString) {
        result.push({
          id: event.id,
          name: event.name,
          startTime: event.startTime,
          endTime: event.endTime,
          type: 'event',
          isCompleted: isCompleted(dateString, event.id),
          isCurrent: false, // será calculado depois
          color: event.color,
        });
      }
    });

    // Ordena: pendentes por horário primeiro, concluídos por horário no final
    result.sort((a, b) => {
      // Se um é concluído e outro não, pendente vem primeiro
      if (a.isCompleted !== b.isCompleted) {
        return a.isCompleted ? 1 : -1;
      }
      // Se ambos têm mesmo status, ordena por horário
      return compareTime(a.startTime, b.startTime);
    });

    return result;
  }, [routines, events, dateString, weekDay, isCompleted]);

  // Determina qual atividade está acontecendo agora
  const currentActivity = useMemo(() => {
    const now = new Date();
    const isToday = formatDate(now) === dateString;

    if (!isToday) return null;

    const currentTime = getCurrentTime();

    return (
      activities.find((activity) =>
        isTimeInRange(currentTime, activity.startTime, activity.endTime)
      ) ?? null
    );
  }, [activities, dateString]);

  // Adiciona flag isCurrent nas atividades
  const activitiesWithCurrent = useMemo(() => {
    return activities.map((activity) => ({
      ...activity,
      isCurrent: currentActivity?.id === activity.id,
    }));
  }, [activities, currentActivity]);

  // Estatísticas do dia
  const stats = useMemo(() => {
    const total = activities.length;
    const completedCount = activities.filter((a) => a.isCompleted).length;
    const pending = total - completedCount;
    const completionRate = total > 0 ? Math.round((completedCount / total) * 100) : 0;

    return {
      total,
      completed: completedCount,
      pending,
      completionRate,
    };
  }, [activities]);

  return {
    activities: activitiesWithCurrent,
    currentActivity,
    stats,
    refresh,
  };
}
