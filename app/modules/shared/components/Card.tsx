import React, { ReactNode } from 'react';
import { View, TouchableOpacity, StyleSheet, ViewStyle } from 'react-native';

interface Props {
  children: ReactNode;
  variant?: 'elevated' | 'outlined' | 'filled';
  onPress?: () => void;
  style?: ViewStyle;
  padding?: 'none' | 'sm' | 'md' | 'lg';
}

const paddingMap = { none: 0, sm: 8, md: 16, lg: 24 };

export function Card({ children, variant = 'elevated', onPress, style, padding = 'md' }: Props) {
  const cardStyle: ViewStyle = {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: paddingMap[padding],
  };

  if (variant === 'outlined') {
    cardStyle.borderWidth = 1;
    cardStyle.borderColor = '#E5E5E5';
  } else if (variant === 'filled') {
    cardStyle.backgroundColor = '#F5F5F5';
  } else {
    cardStyle.shadowColor = '#000';
    cardStyle.shadowOffset = { width: 0, height: 2 };
    cardStyle.shadowOpacity = 0.08;
    cardStyle.shadowRadius = 8;
    cardStyle.elevation = 3;
  }

  const content = <View style={[cardStyle, style]}>{children}</View>;

  if (onPress) {
    return <TouchableOpacity onPress={onPress} activeOpacity={0.9}>{content}</TouchableOpacity>;
  }

  return content;
}
