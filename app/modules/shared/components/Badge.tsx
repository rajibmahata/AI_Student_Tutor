import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

interface Props {
  label: string;
  variant?: 'default' | 'success' | 'warning' | 'error' | 'info' | 'primary';
  size?: 'sm' | 'md';
  icon?: string;
}

const variantColors: Record<string, { bg: string; text: string }> = {
  default: { bg: '#F5F5F5', text: '#404040' },
  success: { bg: '#D1FAE5', text: '#065F46' },
  warning: { bg: '#FEF3C7', text: '#92400E' },
  error: { bg: '#FEE2E2', text: '#991B1B' },
  info: { bg: '#DBEAFE', text: '#1E40AF' },
  primary: { bg: '#EDE9FE', text: '#5B21B6' },
};

export function Badge({ label, variant = 'default', size = 'sm' }: Props) {
  const colors = variantColors[variant];
  const isSmall = size === 'sm';

  return (
    <View style={[styles.badge, { backgroundColor: colors.bg, paddingHorizontal: isSmall ? 8 : 12, paddingVertical: isSmall ? 2 : 6 }]}>
      <Text style={[styles.text, { color: colors.text, fontSize: isSmall ? 12 : 14 }]}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: { borderRadius: 100, alignSelf: 'flex-start' },
  text: { fontWeight: '600' },
});
