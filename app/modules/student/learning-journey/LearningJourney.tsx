import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export function LearningJourney() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Learning Journey</Text>
      <Text style={styles.subtitle}>Select a subject to continue learning</Text>
      {[
        { subject: 'Mathematics', chapters: 12, progress: 45 },
        { subject: 'Science', chapters: 8, progress: 72 },
        { subject: 'English', chapters: 10, progress: 90 },
        { subject: 'Social Studies', chapters: 6, progress: 34 },
      ].map((item, i) => (
        <View key={i} style={styles.subjectCard}>
          <View style={styles.subjectInfo}>
            <Text style={styles.subjectName}>{item.subject}</Text>
            <Text style={styles.subjectMeta}>{item.chapters} chapters</Text>
            <View style={styles.progressBar}>
              <View style={[styles.progressFill, { width: `${item.progress}%` }]} />
            </View>
          </View>
          <Text style={styles.progressText}>{item.progress}%</Text>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FAFAFA', padding: 16 },
  title: { fontSize: 22, fontWeight: '600', color: '#171717' },
  subtitle: { fontSize: 14, color: '#737373', marginTop: 4, marginBottom: 24 },
  subjectCard: {
    backgroundColor: '#FFFFFF', borderRadius: 12, padding: 20, marginBottom: 12,
    flexDirection: 'row', alignItems: 'center',
    shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.06, shadowRadius: 4, elevation: 2,
  },
  subjectInfo: { flex: 1 },
  subjectName: { fontSize: 16, fontWeight: '600', color: '#171717' },
  subjectMeta: { fontSize: 13, color: '#737373', marginTop: 2, marginBottom: 8 },
  progressBar: { height: 6, backgroundColor: '#E5E5E5', borderRadius: 3 },
  progressFill: { height: 6, backgroundColor: '#4F46E5', borderRadius: 3 },
  progressText: { fontSize: 20, fontWeight: '700', color: '#4F46E5', marginLeft: 16 },
});
