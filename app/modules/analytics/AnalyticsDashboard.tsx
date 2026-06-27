import React from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Card } from '../../shared/components/Card';
import { CircularProgress } from '../../shared/components/CircularProgress';
import { Badge } from '../../shared/components/Badge';

export function AnalyticsDashboard() {
  const subjects = [
    { subject: 'Mathematics', score: 82, prev: 75, color: '#4F46E5' },
    { subject: 'Science', score: 78, prev: 80, color: '#10B981' },
    { subject: 'English', score: 91, prev: 85, color: '#F59E0B' },
    { subject: 'Social Studies', score: 45, prev: 52, color: '#EF4444' },
  ];

  const timeData = [
    { subject: 'Math', minutes: 520, color: '#4F46E5' },
    { subject: 'Science', minutes: 380, color: '#10B981' },
    { subject: 'English', minutes: 290, color: '#F59E0B' },
    { subject: 'S. Studies', minutes: 150, color: '#EF4444' },
  ];
  const totalMinutes = timeData.reduce((sum, t) => sum + t.minutes, 0);

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <ScrollView style={styles.container} contentContainerStyle={styles.content}>
        <View style={styles.header}>
          <Text style={styles.title}>Your Analytics</Text>
          <Text style={styles.period}>Last 30 days</Text>
        </View>

        <View style={styles.statsRow}>
          <Card style={styles.statCard}>
            <CircularProgress progress={72.5} size={80} strokeWidth={6} color="#4F46E5" label="72%" />
            <Text style={styles.statLabel}>Overall Progress</Text>
          </Card>
          <Card style={styles.statCard}>
            <Text style={styles.statValue}>24</Text>
            <Text style={styles.statLabel}>Tests Completed</Text>
          </Card>
          <Card style={styles.statCard}>
            <Text style={styles.statValue}>🔥 12</Text>
            <Text style={styles.statLabel}>Day Streak</Text>
          </Card>
        </View>

        <Text style={styles.sectionTitle}>Subject Performance</Text>
        <Card>
          {subjects.map((s, i) => (
            <View key={s.subject} style={[styles.subjectRow, i < subjects.length - 1 && styles.subjectBorder]}>
              <View style={styles.subjectInfo}>
                <Text style={styles.subjectName}>{s.subject}</Text>
                <View style={styles.scoreRow}>
                  <Text style={[styles.scoreValue, { color: s.color }]}>{s.score}%</Text>
                  <Text style={styles.scoreChange}>
                    {s.score > s.prev ? '↑' : '↓'} {Math.abs(s.score - s.prev)}%
                  </Text>
                </View>
              </View>
              <View style={styles.barContainer}>
                <View style={[styles.bar, { width: `${s.score}%`, backgroundColor: s.color }]} />
              </View>
            </View>
          ))}
        </Card>

        <Text style={styles.sectionTitle}>Study Time Distribution</Text>
        <Card>
          <Text style={styles.timeTotal}>{Math.round(totalMinutes / 60)}h {totalMinutes % 60}m total</Text>
          {timeData.map((t) => (
            <View key={t.subject} style={styles.timeRow}>
              <View style={styles.timeLabel}>
                <View style={[styles.timeDot, { backgroundColor: t.color }]} />
                <Text style={styles.timeSubject}>{t.subject}</Text>
              </View>
              <View style={styles.timeBarBg}>
                <View style={[styles.timeBar, { width: `${(t.minutes / totalMinutes) * 100}%`, backgroundColor: t.color }]} />
              </View>
              <Text style={styles.timeValue}>{Math.round(t.minutes / 60)}h</Text>
            </View>
          ))}
        </Card>

        <Text style={styles.sectionTitle}>Strengths & Weak Areas</Text>
        <Card>
          <Text style={styles.subSectionTitle}>Strengths</Text>
          <View style={styles.tagRow}>
            {['English Literature', 'Algebra', 'Biology'].map(tag => (
              <Badge key={tag} label={tag} variant="success" />
            ))}
          </View>
          <Text style={styles.subSectionTitle}>Needs Improvement</Text>
          <View style={styles.tagRow}>
            {['History Dates', 'Chemical Equations'].map(tag => (
              <Badge key={tag} label={tag} variant="warning" />
            ))}
          </View>
        </Card>

        <Text style={styles.sectionTitle}>Recommended Study Plan</Text>
        <Card>
          <Text style={styles.planText}>
            Focus on Social Studies (History) — review chapters 3-5. Practice balancing chemical equations daily for 15 minutes. Continue strong performance in English and Math.
          </Text>
        </Card>

        <Text style={styles.sectionTitle}>Learning Patterns</Text>
        <Card>
          <View style={styles.patternRow}>
            <View style={styles.patternItem}>
              <Text style={styles.patternLabel}>Preferred Time</Text>
              <Text style={styles.patternValue}>Evening</Text>
            </View>
            <View style={styles.patternItem}>
              <Text style={styles.patternLabel}>Avg Session</Text>
              <Text style={styles.patternValue}>42 min</Text>
            </View>
            <View style={styles.patternItem}>
              <Text style={styles.patternLabel}>Pace</Text>
              <Text style={styles.patternValue}>Steady</Text>
            </View>
          </View>
          <View style={[styles.patternRow, { marginTop: 12 }]}>
            <View style={styles.patternItem}>
              <Text style={styles.patternLabel}>Engagement</Text>
              <Badge label="High" variant="success" />
            </View>
          </View>
        </Card>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#FAFAFA' },
  container: { flex: 1 },
  content: { padding: 16, paddingBottom: 48 },
  header: { marginBottom: 16 },
  title: { fontSize: 22, fontWeight: '700', color: '#171717' },
  period: { fontSize: 14, color: '#737373', marginTop: 2 },
  statsRow: { flexDirection: 'row', gap: 10, marginBottom: 24 },
  statCard: { flex: 1, alignItems: 'center', padding: 14 },
  statValue: { fontSize: 22, fontWeight: '700', color: '#4F46E5' },
  statLabel: { fontSize: 11, color: '#737373', marginTop: 4, textAlign: 'center' },
  sectionTitle: { fontSize: 16, fontWeight: '600', color: '#404040', marginBottom: 10, marginTop: 20 },
  subjectRow: { paddingVertical: 14 },
  subjectBorder: { borderBottomWidth: 1, borderBottomColor: '#F5F5F5' },
  subjectInfo: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 },
  subjectName: { fontSize: 15, fontWeight: '500', color: '#171717' },
  scoreRow: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  scoreValue: { fontSize: 16, fontWeight: '700' },
  scoreChange: { fontSize: 13, color: '#737373' },
  barContainer: { height: 6, backgroundColor: '#F5F5F5', borderRadius: 3 },
  bar: { height: 6, borderRadius: 3 },
  timeTotal: { fontSize: 18, fontWeight: '700', color: '#171717', marginBottom: 16 },
  timeRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 12, gap: 10 },
  timeLabel: { flexDirection: 'row', alignItems: 'center', width: 80, gap: 6 },
  timeDot: { width: 8, height: 8, borderRadius: 4 },
  timeSubject: { fontSize: 13, color: '#404040' },
  timeBarBg: { flex: 1, height: 10, backgroundColor: '#F5F5F5', borderRadius: 5 },
  timeBar: { height: 10, borderRadius: 5 },
  timeValue: { fontSize: 12, color: '#737373', width: 30, textAlign: 'right' },
  subSectionTitle: { fontSize: 13, fontWeight: '600', color: '#737373', marginBottom: 8, marginTop: 4 },
  tagRow: { flexDirection: 'row', gap: 6, flexWrap: 'wrap', marginBottom: 12 },
  planText: { fontSize: 14, lineHeight: 22, color: '#404040' },
  patternRow: { flexDirection: 'row', justifyContent: 'space-around' },
  patternItem: { alignItems: 'center' },
  patternLabel: { fontSize: 12, color: '#737373', marginBottom: 4 },
  patternValue: { fontSize: 16, fontWeight: '600', color: '#171717' },
});
