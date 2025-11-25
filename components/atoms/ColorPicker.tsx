import React from 'react';
import { View, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { predefinedColors } from '@/utils/colorHelpers';
import { IconSymbol } from '@/components/ui/icon-symbol';

interface ColorPickerProps {
  selectedColor: string;
  onSelectColor: (color: string) => void;
}

export function ColorPicker({ selectedColor, onSelectColor }: ColorPickerProps) {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.container}
    >
      {predefinedColors.map((color) => {
        const isSelected = color === selectedColor;

        return (
          <TouchableOpacity
            key={color}
            onPress={() => onSelectColor(color)}
            style={[
              styles.colorCircle,
              { backgroundColor: color },
              isSelected && styles.selectedCircle,
            ]}
            activeOpacity={0.7}
          >
            {isSelected && (
              <IconSymbol
                name="checkmark"
                size={20}
                color="#FFFFFF"
              />
            )}
          </TouchableOpacity>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    gap: 12,
    paddingVertical: 8,
  },
  colorCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: 'transparent',
  },
  selectedCircle: {
    borderColor: '#000000',
    borderWidth: 3,
  },
});
