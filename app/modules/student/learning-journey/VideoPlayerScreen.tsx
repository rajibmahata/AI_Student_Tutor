import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Card } from '../../shared/components/Card';

interface Chapter {
  time: number;
  label: string;
}

export function VideoPlayerScreen({ route }: any) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(45);
  const [duration] = useState(240);
  const [playbackSpeed, setPlaybackSpeed] = useState(1);
  const [showControls, setShowControls] = useState(true);
  const [subtitlesOn, setSubtitlesOn] = useState(false);

  const chapters: Chapter[] = [
    { time: 0, label: 'Introduction' },
    { time: 30, label: 'What is Photosynthesis?' },
    { time: 90, label: 'The Chemical Equation' },
    { time: 150, label: 'Factors Affecting Photosynthesis' },
    { time: 200, label: 'Summary & Review' },
  ];

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = Math.floor(seconds % 60);
    return `${m}:${s.toString().padStart(2, '0')}`;
  };

  const getCurrentChapter = () => {
    const active = [...chapters].reverse().find(c => currentTime >= c.time);
    return active?.label || chapters[0].label;
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <View style={styles.container}>
        <TouchableOpacity
          style={styles.videoArea}
          onPress={() => setShowControls(!showControls)}
          activeOpacity={1}
        >
          <View style={styles.videoPlaceholder}>
            <Text style={styles.videoIcon}>🎬</Text>
            <Text style={styles.videoPlaceholderText}>Lesson Video Player</Text>

            {showControls && (
              <View style={styles.controlsOverlay}>
                <TouchableOpacity
                  style={styles.playButton}
                  onPress={() => setIsPlaying(!isPlaying)}
                >
                  <Text style={styles.playIcon}>{isPlaying ? '⏸' : '▶️'}</Text>
                </TouchableOpacity>
              </View>
            )}

            {subtitlesOn && (
              <View style={styles.subtitleBar}>
                <Text style={styles.subtitleText}>
                  "Photosynthesis is the process by which plants convert sunlight into chemical energy..."
                </Text>
              </View>
            )}
          </View>
        </TouchableOpacity>

        <View style={styles.infoArea}>
          <Text style={styles.videoTitle}>Photosynthesis — Complete Lesson</Text>
          <Text style={styles.chapterLabel}>{getCurrentChapter()}</Text>
        </View>

        <View style={styles.progressArea}>
          <TouchableOpacity
            style={styles.progressBarContainer}
            onPress={() => {}}
            activeOpacity={0.7}
          >
            <View style={styles.progressBar}>
              <View style={[styles.progressFill, { width: `${(currentTime / duration) * 100}%` }]} />
            </View>
          </TouchableOpacity>
          <View style={styles.timeRow}>
            <Text style={styles.timeText}>{formatTime(currentTime)}</Text>
            <Text style={styles.timeText}>{formatTime(duration)}</Text>
          </View>
        </View>

        <View style={styles.controlsRow}>
          <TouchableOpacity onPress={() => setPlaybackSpeed(playbackSpeed === 1 ? 1.5 : playbackSpeed === 1.5 ? 2 : 0.5)} style={styles.controlButton}>
            <Text style={styles.controlText}>{playbackSpeed}x</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.controlButton} onPress={() => setSubtitlesOn(!subtitlesOn)}>
            <Text style={[styles.controlText, subtitlesOn && styles.controlActive]}>CC</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.controlButton}>
            <Text style={styles.controlText}>🔊</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.controlButton}>
            <Text style={styles.controlText}>⛶</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.chaptersArea}>
          <Text style={styles.sectionTitle}>Chapters</Text>
          {chapters.map((ch, i) => (
            <TouchableOpacity
              key={i}
              style={[styles.chapterRow, currentTime >= ch.time && styles.chapterActive]}
              onPress={() => setCurrentTime(ch.time)}
            >
              <View style={styles.chapterMarker}>
                <View style={[styles.chapterDot, currentTime >= ch.time && styles.chapterDotActive]} />
                {i < chapters.length - 1 && <View style={styles.chapterLine} />}
              </View>
              <View style={styles.chapterInfo}>
                <Text style={[styles.chapterLabel, currentTime >= ch.time && styles.chapterLabelActive]}>
                  {ch.label}
                </Text>
                <Text style={styles.chapterTime}>{formatTime(ch.time)}</Text>
              </View>
            </TouchableOpacity>
          ))}
        </View>

        <TouchableOpacity style={styles.downloadButton}>
          <Text style={styles.downloadText}>Download for Offline (Coming Soon)</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#000' },
  container: { flex: 1 },
  videoArea: { width: '100%', aspectRatio: 16 / 9, backgroundColor: '#1a1a2e' },
  videoPlaceholder: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  videoIcon: { fontSize: 48 },
  videoPlaceholderText: { color: '#FFFFFF', fontSize: 18, marginTop: 12 },
  controlsOverlay: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, justifyContent: 'center', alignItems: 'center' },
  playButton: { width: 64, height: 64, borderRadius: 32, backgroundColor: 'rgba(79, 70, 229, 0.9)', justifyContent: 'center', alignItems: 'center' },
  playIcon: { fontSize: 28 },
  subtitleBar: { position: 'absolute', bottom: 8, left: 16, right: 16, backgroundColor: 'rgba(0,0,0,0.7)', borderRadius: 4, padding: 8 },
  subtitleText: { color: '#FFFFFF', fontSize: 14, textAlign: 'center' },
  infoArea: { padding: 16, backgroundColor: '#FFFFFF' },
  videoTitle: { fontSize: 18, fontWeight: '600', color: '#171717' },
  chapterLabel: { fontSize: 13, color: '#4F46E5', marginTop: 4, fontWeight: '500' },
  progressArea: { paddingHorizontal: 16, backgroundColor: '#FFFFFF', paddingBottom: 4 },
  progressBarContainer: { paddingVertical: 8 },
  progressBar: { height: 4, backgroundColor: '#E5E5E5', borderRadius: 2 },
  timeRow: { flexDirection: 'row', justifyContent: 'space-between', marginTop: -8 },
  timeText: { fontSize: 12, color: '#737373' },
  controlsRow: { flexDirection: 'row', justifyContent: 'space-around', padding: 12, backgroundColor: '#FFFFFF', borderBottomWidth: 1, borderBottomColor: '#E5E5E5' },
  controlButton: { padding: 10 },
  controlText: { fontSize: 16, color: '#404040', fontWeight: '600' },
  controlActive: { color: '#4F46E5' },
  chaptersArea: { padding: 16, backgroundColor: '#FAFAFA', flex: 1 },
  sectionTitle: { fontSize: 16, fontWeight: '600', color: '#171717', marginBottom: 12 },
  chapterRow: { flexDirection: 'row', marginBottom: 4, minHeight: 44 },
  chapterActive: {},
  chapterMarker: { width: 24, alignItems: 'center', marginRight: 12 },
  chapterDot: { width: 10, height: 10, borderRadius: 5, backgroundColor: '#D4D4D4', marginTop: 4 },
  chapterDotActive: { backgroundColor: '#4F46E5' },
  chapterLine: { width: 2, flex: 1, backgroundColor: '#E5E5E5', marginTop: 4 },
  chapterInfo: { flex: 1, paddingBottom: 16 },
  chapterLabelActive: { color: '#171717', fontWeight: '600' },
  chapterTime: { fontSize: 12, color: '#A3A3A3', marginTop: 2 },
  downloadButton: { padding: 16, backgroundColor: '#4F46E5', alignItems: 'center' },
  downloadText: { color: '#FFFFFF', fontSize: 14, fontWeight: '500' },
});
