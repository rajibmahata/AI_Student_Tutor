import React from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import { Card } from '../../shared/components/Card';
import { CircularProgress } from '../../shared/components/CircularProgress';
import { Badge } from '../../shared/components/Badge';

export function StudentDashboard() {
  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <Text style={styles.greeting}>Hi, Rahul!</Text>
        <Text style={styles.subtitle}>Keep up the great work</Text>
      </View>

      <Card>
        <View style={styles.progressRow}>
          <CircularProgress progress={65} size={100} strokeWidth={8} label="65%" />
          <View style={styles.progressStats}>
            <View style={styles.stat}>
              <Text style={styles.statValue}>12</Text>
              <Text style={styles.statLabel}>Day Streak</Text>
            </View>
            <View style={styles.stat}>
              <Text style={styles.statValue}>45</Text>
              <Text style={styles.statLabel}>min today</Text>
            </View>
          </View>
        </View>
      </Card>

      <Text style={styles.sectionTitle}>Continue Learning</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.horizontalScroll}>
        {[
          { subject: 'Math', chapter: 'Algebra', progress: 45 },
          { subject: 'Science', chapter: 'Photosynthesis', progress: 72 },
          { subject: 'English', chapter: 'Grammar', progress: 90 },
        ].map((item, i) => (
          <Card key={i} style={styles.topicCard}>
            <Text style={styles.topicSubject}>{item.subject}</Text>
            <Text style={styles.topicChapter}>{item.chapter}</Text>
            <View style={styles.progressBar}>
              <View style={[styles.progressFill, { width: `${item.progress}%` }]} />
            </View>
            <Text style={styles.progressText}>{item.progress}%</Text>
          </Card>
        ))}
      </ScrollView>

      <Text style={styles.sectionTitle}>Upcoming Tests</Text>
      {[
        { subject: 'Physics', type: 'Mock Test', date: 'Tomorrow, 10:00 AM' },
        { subject: 'Chemistry', type: 'Final Assessment', date: 'Jun 30, 2:00 PM' },
      ].map((test, i) => (
        <Card key={i} style={styles.testCard}>
          <Text style={styles.testSubject}>{test.subject}</Text>
          <Text style={styles.testType}>{test.type}</Text>
          <Text style={styles.testDate}>{test.date}</Text>
        </Card>
      ))}

      <Text style={styles.sectionTitle}>Achievements</Text>
      <View style={styles.badgeRow}>
        <Badge label="Math Whiz" variant="success" />
        <Badge label="7-Day Streak" variant="info" />
        <Badge label="Quick Learner" variant="primary" />
      </View>
      <Text style={styles.pointsText}>1,250 points</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FAFAFA' },
  content: { padding: 16, paddingBottom: 32 },
  header: { marginBottom: 20 },
  greeting: { fontSize: 28, fontWeight: '700', color: '#171717' },
  subtitle: { fontSize: 16, color: '#737373', marginTop: 4 },
  progressRow: { flexDirection: 'row', alignItems: 'center', gap: 24 },
  progressStats: { flex: 1, gap: 12 },
  stat: {},
  statValue: { fontSize: 24, fontWeight: '700', color: '#4F46E5' },
  statLabel: { fontSize: 14, color: '#737373' },
  sectionTitle: { fontSize: 18, fontWeight: '600', color: '#171717', marginTop: 24, marginBottom: 12 },
  horizontalScroll: { marginBottom: 8 },
  topicCard: { width: 160, marginRight: 12, padding: 16 },
  topicSubject: { fontSize: 14, fontWeight: '600', color: '#4F46E5' },
  topicChapter: { fontSize: 13, color: '#404040', marginTop: 4, marginBottom: 8 },
  progressBar: { height: 4, backgroundColor: '#E5E5E5', borderRadius: 2 },
  progressFill: { height: 4, backgroundColor: '#4F46E5', borderRadius: 2 },
  progressText: { fontSize: 12, color: '#737373', marginTop: 4 },
  testCard: { padding: 16, marginBottom: 8 },
  testSubject: { fontSize: 16, fontWeight: '600', color: '#171717' },
  testType: { fontSize: 14, color: '#737373', marginTop: 2 },
  testDate: { fontSize: 12, color: '#A3A3A3', marginTop: 4 },
  badgeRow: { flexDirection: 'row', gap: 8, flexWrap: 'wrap' },
  pointsText: { fontSize: 18, fontWeight: '700', color: '#F59E0B', marginTop: 12 },
});
