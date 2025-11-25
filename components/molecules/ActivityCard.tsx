import { CheckBox } from '@/components/atoms/CheckBox';
import { ThemedText } from '@/components/themed-text';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { Activity } from '@/types';
import { lightenColor } from '@/utils/colorHelpers';
import React from 'react';
import { StyleSheet, TouchableOpacity, View } from 'react-native';

interface ActivityCardProps {
  activity: Activity;
  onToggleComplete: () => void;
  onPress?: () => void;
  onLongPress?: () => void;
}

export function ActivityCard({
  activity,
  onToggleComplete,
  onPress,
  onLongPress,
}: ActivityCardProps) {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';

  const backgroundColor = isDark ? '#2C2C2E' : '#FFFFFF';
  const currentBg = lightenColor(activity.color, 85);

  return (
    <TouchableOpacity
      onPress={onPress}
      onLongPress={onLongPress}
      activeOpacity={0.7}
      style={[
        styles.container,
        {
          backgroundColor: activity.isCurrent ? currentBg : backgroundColor,
          borderColor: activity.isCurrent ? activity.color : isDark ? '#3A3A3C' : '#E5E5EA',
          borderWidth: activity.isCurrent ? 2 : 1,
          opacity: activity.isCompleted ? 0.5 : 1,
        },
      ]}
    >
      {/* Barra de cor lateral */}
      <View
        style={[
          styles.colorBar,
          { backgroundColor: activity.color },
        ]}
      />

      {/* Conteúdo */}
      <View style={styles.content}>
        <View style={styles.header}>
          <CheckBox
            checked={activity.isCompleted}
            onToggle={onToggleComplete}
            color={activity.color}
            size={28}
          />
          
          <View style={styles.info}>
            <ThemedText style={styles.name} numberOfLines={1}>
              {activity.name}
            </ThemedText>

            <View style={styles.timeContainer}>
              <ThemedText style={styles.time}>
                {activity.startTime} - {activity.endTime}
              </ThemedText>

              {activity.type === 'event' && (
                <View style={[styles.badge, { backgroundColor: activity.color }]}>
                  <ThemedText style={styles.badgeText}>Evento</ThemedText>
                </View>
              )}
            </View>
          </View>
          
        </View>

        {activity.isCurrent && (
          <View style={styles.currentIndicator}>
            <View style={[styles.currentDot, { backgroundColor: activity.color }]} />
            <ThemedText style={[styles.currentText, { color: activity.color }]}>
              Acontecendo agora
            </ThemedText>
          </View>
        )}
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    borderRadius: 12,
    overflow: 'hidden',
    marginVertical: 6,
  },
  colorBar: {
    width: 4,
  },
  content: {
    flex: 1,
    padding: 12,
    gap: 8,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  info: {
    flex: 1,
    gap: 4,
  },
  name: {
    fontSize: 16,
    fontWeight: '600',
  },
  timeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  time: {
    fontSize: 14,
    opacity: 0.7,
  },
  badge: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 8,
  },
  badgeText: {
    fontSize: 10,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  currentIndicator: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  currentDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  currentText: {
    fontSize: 12,
    fontWeight: '600',
  },
});
