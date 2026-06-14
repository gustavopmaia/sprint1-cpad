import React from 'react';
import { TouchableOpacity, Text, StyleSheet, ViewStyle } from 'react-native';
import { Colors } from '../theme/colors';

interface Props {
  label: string;
  onPress: () => void;
  variant?: 'solid' | 'outline';
  disabled?: boolean;
  style?: ViewStyle;
}

export default function PrimaryButton({ label, onPress, variant = 'solid', disabled, style }: Props) {
  const isSolid = variant === 'solid';

  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={disabled}
      activeOpacity={0.75}
      style={[
        styles.base,
        isSolid ? styles.solid : styles.outline,
        disabled && styles.disabled,
        style,
      ]}
    >
      <Text style={[styles.label, !isSolid && styles.labelOutline, disabled && styles.labelDisabled]}>
        {label}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  base: {
    borderRadius: 8,
    paddingVertical: 15,
    alignItems: 'center',
    justifyContent: 'center',
  },
  solid: {
    backgroundColor: Colors.primary,
  },
  outline: {
    backgroundColor: Colors.card,
    borderWidth: 1.5,
    borderColor: Colors.border,
  },
  disabled: {
    opacity: 0.5,
  },
  label: {
    fontSize: 16,
    fontWeight: '700',
    color: Colors.textLight,
    letterSpacing: 0.3,
  },
  labelOutline: {
    color: Colors.text,
  },
  labelDisabled: {
    color: Colors.textSecondary,
  },
});
