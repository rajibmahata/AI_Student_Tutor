import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

interface Props {
  progress: number;
  size?: number;
  strokeWidth?: number;
  color?: string;
  label?: string;
}

export function CircularProgress({ progress, size = 120, strokeWidth = 8, color = '#4F46E5', label }: Props) {
  const clampedProgress = Math.min(100, Math.max(0, progress));
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (clampedProgress / 100) * circumference;

  return (
    <View style={[styles.container, { width: size, height: size }]}>
      <View style={styles.background}>
        <View style={[styles.ring, { width: size, height: size }]}>
          <View style={[styles.halfCircle, styles.leftHalf, { width: size / 2, height: size }]}>
            <View style={[styles.arc, {
              width: size,
              height: size,
              borderRadius: size / 2,
              borderWidth: strokeWidth,
              borderColor: color,
              borderRightColor: 'transparent',
              borderBottomColor: 'transparent',
              transform: [{ rotate: '45deg' }],
            }]} />
          </View>
        </View>
      </View>
      <View style={[styles.center, { width: size - strokeWidth * 4, height: size - strokeWidth * 4, borderRadius: (size - strokeWidth * 4) / 2 }]}>
        <Text style={[styles.label, { fontSize: size * 0.2 }]}>{label || `${clampedProgress}%`}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { alignItems: 'center', justifyContent: 'center', position: 'relative' },
  background: { position: 'absolute' },
  ring: { position: 'relative', overflow: 'hidden' },
  halfCircle: { position: 'absolute', overflow: 'hidden' },
  leftHalf: { left: 0 },
  arc: { position: 'absolute' },
  center: { backgroundColor: '#FFFFFF', alignItems: 'center', justifyContent: 'center', elevation: 2 },
  label: { fontWeight: '700', color: '#171717' },
});
