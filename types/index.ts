export interface Routine {
  id: string;
  name: string;
  startTime: string; // "HH:mm"
  endTime: string; // "HH:mm"
  weekDays: number[]; // [0-6] (0=Dom, 6=Sáb)
  color: string; // hex color
  isActive: boolean;
}

export interface Event {
  id: string;
  name: string;
  date: string; // "YYYY-MM-DD"
  startTime: string; // "HH:mm"
  endTime: string; // "HH:mm"
  color: string;
}

export interface Activity {
  id: string;
  name: string;
  startTime: string;
  endTime: string;
  type: 'routine' | 'event';
  isCompleted: boolean;
  isCurrent: boolean; // está acontecendo agora
  color: string;
}

export type CompletedActivities = Record<string, string[]>; // { "2025-11-17": ["id1", "id2"] }
