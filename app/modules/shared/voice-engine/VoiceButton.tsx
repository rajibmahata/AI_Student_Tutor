import React, { useState, useRef, useCallback } from 'react';
import { View, Text, TouchableOpacity, Animated, StyleSheet } from 'react-native';

type VoiceState = 'idle' | 'listening' | 'processing' | 'speaking';

interface Props {
  onStateChange?: (state: VoiceState) => void;
  onTranscript?: (text: string) => void;
  disabled?: boolean;
  size?: 'md' | 'lg';
}

const stateConfig: Record<VoiceState, { color: string; label: string; pulseScale: number }> = {
  idle: { color: '#4F46E5', label: 'Tap to speak', pulseScale: 1.0 },
  listening: { color: '#4338CA', label: 'Listening...', pulseScale: 1.05 },
  processing: { color: '#A3A3A3', label: 'Processing...', pulseScale: 1.0 },
  speaking: { color: '#7C3AED', label: 'Speaking...', pulseScale: 1.05 },
};

export function VoiceButton({ onStateChange, onTranscript, disabled = false, size = 'lg' }: Props) {
  const [state, setState] = useState<VoiceState>('idle');
  const [isPressed, setIsPressed] = useState(false);
  const pulseAnim = useRef(new Animated.Value(1)).current;
  const waveAnim1 = useRef(new Animated.Value(0)).current;
  const waveAnim2 = useRef(new Animated.Value(0)).current;
  const waveAnim3 = useRef(new Animated.Value(0)).current;

  const config = stateConfig[state];
  const buttonSize = size === 'lg' ? 72 : 56;

  const startPulse = useCallback(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, { toValue: config.pulseScale, duration: 800, useNativeDriver: true }),
        Animated.timing(pulseAnim, { toValue: 1, duration: 800, useNativeDriver: true }),
      ])
    ).start();
  }, [pulseAnim, config.pulseScale]);

  const startWaveform = useCallback(() => {
    const createWave = (anim: Animated.Value) =>
      Animated.loop(
        Animated.sequence([
          Animated.timing(anim, { toValue: 1, duration: 300 + Math.random() * 200, useNativeDriver: true }),
          Animated.timing(anim, { toValue: 0.2, duration: 300 + Math.random() * 200, useNativeDriver: true }),
        ])
      );
    createWave(waveAnim1).start();
    createWave(waveAnim2).start();
    createWave(waveAnim3).start();
  }, [waveAnim1, waveAnim2, waveAnim3]);

  const handlePressIn = () => {
    if (disabled || state !== 'idle') return;
    setIsPressed(true);
    setState('listening');
    onStateChange?.('listening');
    startPulse();
    startWaveform();
  };

  const handlePressOut = () => {
    if (!isPressed) return;
    setIsPressed(false);
    setState('processing');
    onStateChange?.('processing');
    onTranscript?.('Sample transcribed text from student...');

    setTimeout(() => {
      setState('speaking');
      onStateChange?.('speaking');
      startPulse();
      startWaveform();

      setTimeout(() => {
        setState('idle');
        onStateChange?.('idle');
        pulseAnim.stopAnimation();
        waveAnim1.stopAnimation();
        waveAnim2.stopAnimation();
        waveAnim3.stopAnimation();
        pulseAnim.setValue(1);
      }, 3000);
    }, 1500);
  };

  return (
    <View style={styles.container}>
      <Animated.View style={[
        styles.outerRing,
        { width: buttonSize + 32, height: buttonSize + 32, borderRadius: (buttonSize + 32) / 2 },
        { transform: [{ scale: pulseAnim }], opacity: state !== 'idle' ? 0.3 : 0 }
      ]} />

      {(state === 'listening' || state === 'speaking') && (
        <View style={[styles.waveformBar, { position: 'absolute', top: -(buttonSize + 16) }]}>
          <Animated.View style={[styles.waveBar, { transform: [{ scaleY: waveAnim1 }], backgroundColor: config.color }]} />
          <Animated.View style={[styles.waveBar, { transform: [{ scaleY: waveAnim2 }], backgroundColor: config.color }]} />
          <Animated.View style={[styles.waveBar, { transform: [{ scaleY: waveAnim3 }], backgroundColor: config.color }]} />
        </View>
      )}

      <TouchableOpacity
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        disabled={disabled || state === 'processing'}
        activeOpacity={0.8}
        style={[
          styles.button,
          {
            width: buttonSize,
            height: buttonSize,
            borderRadius: buttonSize / 2,
            backgroundColor: config.color,
          },
        ]}
      >
        <Text style={[styles.icon, { fontSize: buttonSize * 0.35 }]}>
          {state === 'idle' ? '🎤' : state === 'listening' ? '🔴' : state === 'processing' ? '⏳' : '🔊'}
        </Text>
      </TouchableOpacity>

      <Text style={[styles.label, { color: config.color }]}>{config.label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { alignItems: 'center', justifyContent: 'center', position: 'relative' },
  outerRing: { position: 'absolute', backgroundColor: '#4F46E5', opacity: 0 },
  button: { justifyContent: 'center', alignItems: 'center', shadowColor: '#000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.2, shadowRadius: 8, elevation: 6 },
  icon: {},
  label: { marginTop: 12, fontSize: 14, fontWeight: '500' },
  waveformBar: { flexDirection: 'row', alignItems: 'flex-end', gap: 4, height: 40 },
  waveBar: { width: 4, height: '100%', borderRadius: 2, minHeight: 4 },
});
