import React from 'react';
import { FlatList, StyleSheet, View } from 'react-native';
import { ThemedText } from '@/components/themed-text';
import { ActivityCard } from '@/components/molecules/ActivityCard';
import { Activity } from '@/types';

interface ActivityListProps {
  activities: Activity[];
  onToggleComplete: (id: string) => void;
  onEditActivity?: (id: string, type: 'routine' | 'event') => void;
  onDeleteActivity?: (id: string, type: 'routine' | 'event') => void;
}

export function ActivityList({
  activities,
  onToggleComplete,
  onEditActivity,
  onDeleteActivity,
}: ActivityListProps) {
  if (activities.length === 0) {
    return (
      <View style={styles.emptyContainer}>
        <ThemedText style={styles.emptyText}>
          Nenhuma atividade para este dia
        </ThemedText>
        <ThemedText style={styles.emptySubtext}>
          Toque no botão + para adicionar uma rotina ou evento
        </ThemedText>
      </View>
    );
  }

  return (
    <FlatList
      data={activities}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => (
        <ActivityCard
          activity={item}
          onToggleComplete={() => onToggleComplete(item.id)}
          onPress={() => onEditActivity?.(item.id, item.type)}
          onLongPress={() => onDeleteActivity?.(item.id, item.type)}
        />
      )}
      contentContainerStyle={styles.listContent}
      showsVerticalScrollIndicator={false}
    />
  );
}

const styles = StyleSheet.create({
  listContent: {
    paddingBottom: 100, // Espaço para o FAB
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 32,
    gap: 8,
  },
  emptyText: {
    fontSize: 18,
    fontWeight: '600',
    textAlign: 'center',
  },
  emptySubtext: {
    fontSize: 14,
    opacity: 0.6,
    textAlign: 'center',
  },
});
