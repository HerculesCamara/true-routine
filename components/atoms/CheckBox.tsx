import React from 'react';
import { TouchableOpacity, StyleSheet, ViewStyle } from 'react-native';
import { IconSymbol } from '@/components/ui/icon-symbol';

interface CheckBoxProps {
  checked: boolean;
  onToggle: () => void;
  color?: string;
  size?: number;
  style?: ViewStyle;
}

export function CheckBox({
  checked,
  onToggle,
  color = '#007AFF',
  size = 24,
  style,
}: CheckBoxProps) {
  return (
    <TouchableOpacity
      onPress={onToggle}
      style={[
        styles.container,
        {
          width: size,
          height: size,
          borderRadius: size / 2,
          borderColor: color,
          backgroundColor: checked ? color : 'transparent',
        },
        style,
      ]}
      activeOpacity={0.7}
    >
      {checked && (
        <IconSymbol
          name="checkmark"
          size={size * 0.7}
          color="#FFFFFF"
        />
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    borderWidth: 2,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
