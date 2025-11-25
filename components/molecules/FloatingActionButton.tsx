import React, { useState } from 'react';
import {
  View,
  TouchableOpacity,
  StyleSheet,
  Modal,
  Pressable,
  Animated,
} from 'react-native';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { ThemedText } from '@/components/themed-text';
import { useColorScheme } from '@/hooks/use-color-scheme';

interface FloatingActionButtonProps {
  onPressRoutine: () => void;
  onPressEvent: () => void;
}

export function FloatingActionButton({
  onPressRoutine,
  onPressEvent,
}: FloatingActionButtonProps) {
  const colorScheme = useColorScheme();
  const [isMenuVisible, setIsMenuVisible] = useState(false);
  const isDark = colorScheme === 'dark';

  const openMenu = () => setIsMenuVisible(true);
  const closeMenu = () => setIsMenuVisible(false);

  const handleRoutinePress = () => {
    closeMenu();
    onPressRoutine();
  };

  const handleEventPress = () => {
    closeMenu();
    onPressEvent();
  };

  return (
    <>
      {/* Botão Principal */}
      <TouchableOpacity
        style={[styles.fab, { backgroundColor: '#007AFF' }]}
        onPress={openMenu}
        activeOpacity={0.8}
      >
        <IconSymbol name="plus" size={28} color="#FFFFFF" />
      </TouchableOpacity>

      {/* Menu Modal */}
      <Modal
        visible={isMenuVisible}
        transparent
        animationType="fade"
        onRequestClose={closeMenu}
      >
        <Pressable style={styles.overlay} onPress={closeMenu}>
          <View style={styles.menuContainer}>
            {/* Opção: Nova Rotina */}
            <TouchableOpacity
              style={[
                styles.menuItem,
                { backgroundColor: isDark ? '#2C2C2E' : '#FFFFFF' },
              ]}
              onPress={handleRoutinePress}
              activeOpacity={0.7}
            >
              <View
                style={[styles.iconContainer, { backgroundColor: '#34C759' }]}
              >
                <IconSymbol name="repeat" size={24} color="#FFFFFF" />
              </View>
              <View style={styles.menuTextContainer}>
                <ThemedText style={styles.menuTitle}>Nova Rotina</ThemedText>
                <ThemedText style={styles.menuSubtitle}>
                  Atividade que se repete
                </ThemedText>
              </View>
            </TouchableOpacity>

            {/* Opção: Novo Evento */}
            <TouchableOpacity
              style={[
                styles.menuItem,
                { backgroundColor: isDark ? '#2C2C2E' : '#FFFFFF' },
              ]}
              onPress={handleEventPress}
              activeOpacity={0.7}
            >
              <View
                style={[styles.iconContainer, { backgroundColor: '#FF9500' }]}
              >
                <IconSymbol name="calendar" size={24} color="#FFFFFF" />
              </View>
              <View style={styles.menuTextContainer}>
                <ThemedText style={styles.menuTitle}>Novo Evento</ThemedText>
                <ThemedText style={styles.menuSubtitle}>
                  Atividade única
                </ThemedText>
              </View>
            </TouchableOpacity>
          </View>
        </Pressable>
      </Modal>
    </>
  );
}

const styles = StyleSheet.create({
  fab: {
    position: 'absolute',
    bottom: 24,
    right: 24,
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
  },
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  menuContainer: {
    width: '85%',
    maxWidth: 400,
    gap: 12,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderRadius: 16,
    gap: 16,
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
  },
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
  },
  menuTextContainer: {
    flex: 1,
    gap: 2,
  },
  menuTitle: {
    fontSize: 18,
    fontWeight: '600',
  },
  menuSubtitle: {
    fontSize: 14,
    opacity: 0.6,
  },
});
