import React from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import { Card } from '../../shared/components/Card';
import { Badge } from '../../shared/components/Badge';

export function TutorDashboard() {
  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <Text style={styles.greeting}>Welcome back, Ms. Sharma</Text>
        <Badge label="3 pending" variant="warning" />
      </View>

      <View style={styles.statsRow}>
        {[
          { value: '42', label: 'Students' },
          { value: '8', label: 'Pending Reviews' },
          { value: '72%', label: 'Avg Progress' },
        ].map((stat, i) => (
          <Card key={i} style={styles.statCard}>
            <Text style={styles.statValue}>{stat.value}</Text>
            <Text style={styles.statLabel}>{stat.label}</Text>
          </Card>
        ))}
      </View>

      <Text style={styles.sectionTitle}>Assigned Students</Text>
      {[
        { name: 'Rahul Kumar', grade: 10, progress: 65, lastActive: '2 hours ago' },
        { name: 'Priya Singh', grade: 9, progress: 78, lastActive: '30 min ago' },
        { name: 'Amit Rathore', grade: 10, progress: 42, lastActive: '1 day ago' },
      ].map((student, i) => (
        <Card key={i} style={styles.studentCard}>
          <View style={styles.studentRow}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>{student.name.charAt(0)}</Text>
            </View>
            <View style={styles.studentInfo}>
              <Text style={styles.studentName}>{student.name}</Text>
              <Text style={styles.studentMeta}>Grade {student.grade} · Last active {student.lastActive}</Text>
              <View style={styles.progressBar}>
                <View style={[styles.progressFill, { width: `${student.progress}%` }]} />
              </View>
            </View>
            <Text style={styles.progressPercent}>{student.progress}%</Text>
          </View>
        </Card>
      ))}

      <Text style={styles.sectionTitle}>Pending Reviews</Text>
      {[
        { title: 'Photosynthesis - Lesson', type: 'Lesson', generated: '2 hours ago' },
        { title: 'Algebra - MCQ Test', type: 'Assessment', generated: '5 hours ago' },
      ].map((review, i) => (
        <Card key={i} style={styles.reviewCard}>
          <Badge label={review.type} variant="info" />
          <Text style={styles.reviewTitle}>{review.title}</Text>
          <Text style={styles.reviewMeta}>Generated {review.generated}</Text>
        </Card>
      ))}

      <Text style={styles.sectionTitle}>AI Analytics</Text>
      <Card>
        <Text style={styles.analyticsPlaceholder}>
          Interest areas and engagement trends will appear here (Phase 4)
        </Text>
      </Card>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FAFAFA' },
  content: { padding: 16, paddingBottom: 32 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 },
  greeting: { fontSize: 22, fontWeight: '600', color: '#171717' },
  statsRow: { flexDirection: 'row', gap: 12, marginBottom: 24 },
  statCard: { flex: 1, alignItems: 'center', padding: 16 },
  statValue: { fontSize: 24, fontWeight: '700', color: '#7C3AED' },
  statLabel: { fontSize: 12, color: '#737373', marginTop: 4 },
  sectionTitle: { fontSize: 18, fontWeight: '600', color: '#171717', marginTop: 20, marginBottom: 12 },
  studentCard: { padding: 16, marginBottom: 8 },
  studentRow: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  avatar: { width: 44, height: 44, borderRadius: 22, backgroundColor: '#EDE9FE', justifyContent: 'center', alignItems: 'center' },
  avatarText: { fontSize: 18, fontWeight: '600', color: '#7C3AED' },
  studentInfo: { flex: 1 },
  studentName: { fontSize: 16, fontWeight: '600', color: '#171717' },
  studentMeta: { fontSize: 12, color: '#737373', marginTop: 2 },
  progressBar: { height: 4, backgroundColor: '#E5E5E5', borderRadius: 2, marginTop: 6 },
  progressFill: { height: 4, backgroundColor: '#10B981', borderRadius: 2 },
  progressPercent: { fontSize: 18, fontWeight: '700', color: '#10B981' },
  reviewCard: { padding: 16, marginBottom: 8, gap: 8 },
  reviewTitle: { fontSize: 16, fontWeight: '600', color: '#171717' },
  reviewMeta: { fontSize: 12, color: '#A3A3A3' },
  analyticsPlaceholder: { fontSize: 14, color: '#A3A3A3', fontStyle: 'italic', textAlign: 'center', padding: 24 },
});
