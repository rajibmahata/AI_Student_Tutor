import React, { useState } from 'react';
import { View, Text, TouchableOpacity, FlatList, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Card } from '../../shared/components/Card';
import { Badge } from '../../shared/components/Badge';

interface Notification {
  id: string; type: string; priority: string; title: string; message: string; time: string; isRead: boolean; actionType: string;
}

interface Props {
  role: 'tutor' | 'principal' | 'superadmin';
}

const tutorNotifications: Notification[] = [
  { id: '1', type: 'ContentPendingApproval', priority: 'high', title: 'New Content Ready', message: 'Photosynthesis lesson generated and pending your approval.', time: '5 min ago', isRead: false, actionType: 'approve' },
  { id: '2', type: 'StudentAnswerSubmitted', priority: 'medium', title: 'Answer Submitted', message: 'Rahul Kumar submitted a subjective answer for Biology.', time: '30 min ago', isRead: false, actionType: 'evaluate' },
  { id: '3', type: 'NewStudentAssignment', priority: 'low', title: 'New Student Assigned', message: 'Anjali Sharma has been assigned to you for Mathematics.', time: '2 hours ago', isRead: true, actionType: 'acknowledge' },
];

export function NotificationCenter({ role }: Props) {
  const [notifications, setNotifications] = useState(tutorNotifications);
  const [filter, setFilter] = useState('all');
  const unreadCount = notifications.filter(n => !n.isRead).length;

  const handleAction = (id: string, action: string) => {
    setNotifications(prev =>
      prev.map(n => n.id === id ? { ...n, isRead: true } : n)
    );
  };

  const priorityBadge = (p: string) => {
    const map: Record<string, any> = { high: 'error', medium: 'warning', low: 'info', urgent: 'error' };
    return map[p] || 'default';
  };

  const typeLabel = (t: string) => {
    const map: Record<string, string> = {
      ContentPendingApproval: 'Content',
      StudentAnswerSubmitted: 'Answer',
      NewStudentAssignment: 'Assignment',
      TutorApprovalRequest: 'Approval',
      EscalationRaised: 'Escalation',
      FinalTutorApproval: 'Final Approve',
      PlatformAlert: 'Alert',
    };
    return map[t] || t;
  };

  const renderItem = ({ item }: { item: Notification }) => (
    <Card style={[styles.notifCard, !item.isRead && styles.unreadCard]}>
      <TouchableOpacity onPress={() => handleAction(item.id, item.actionType)}>
        <View style={styles.notifHeader}>
          <View style={styles.notifLeft}>
            {!item.isRead && <View style={styles.unreadDot} />}
            <Badge label={typeLabel(item.type)} variant={priorityBadge(item.priority)} />
            <Text style={styles.notifTime}>{item.time}</Text>
          </View>
          <Text style={styles.arrow}>→</Text>
        </View>
        <Text style={styles.notifTitle}>{item.title}</Text>
        <Text style={styles.notifMessage}>{item.message}</Text>
        {!item.isRead && item.actionType && (
          <TouchableOpacity
            style={styles.actionButton}
            onPress={() => handleAction(item.id, item.actionType)}
          >
            <Text style={styles.actionText}>
              {item.actionType === 'approve' ? '✓ Approve' :
               item.actionType === 'evaluate' ? '📝 Evaluate' :
               item.actionType === 'acknowledge' ? '✓ Acknowledge' : 'View'}
            </Text>
          </TouchableOpacity>
        )}
      </TouchableOpacity>
    </Card>
  );

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <View style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.title}>Notifications</Text>
          {unreadCount > 0 && (
            <Badge label={`${unreadCount} unread`} variant="error" />
          )}
        </View>

        <FlatList
          data={notifications}
          renderItem={renderItem}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.list}
          ListEmptyComponent={
            <View style={styles.empty}>
              <Text style={styles.emptyIcon}>🔔</Text>
              <Text style={styles.emptyText}>No notifications</Text>
            </View>
          }
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#FAFAFA' },
  container: { flex: 1 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 16 },
  title: { fontSize: 22, fontWeight: '600', color: '#171717' },
  list: { padding: 16, paddingTop: 0 },
  notifCard: { padding: 16, marginBottom: 10 },
  unreadCard: { borderLeftWidth: 3, borderLeftColor: '#4F46E5' },
  notifHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 },
  notifLeft: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  unreadDot: { width: 8, height: 8, borderRadius: 4, backgroundColor: '#4F46E5' },
  notifTime: { fontSize: 12, color: '#A3A3A3' },
  arrow: { fontSize: 16, color: '#A3A3A3' },
  notifTitle: { fontSize: 16, fontWeight: '600', color: '#171717', marginBottom: 4 },
  notifMessage: { fontSize: 14, color: '#737373', lineHeight: 20 },
  actionButton: { backgroundColor: '#EEF2FF', borderRadius: 6, padding: 8, marginTop: 10, alignSelf: 'flex-start' },
  actionText: { fontSize: 13, fontWeight: '600', color: '#4F46E5' },
  empty: { alignItems: 'center', padding: 48 },
  emptyIcon: { fontSize: 48, marginBottom: 12 },
  emptyText: { fontSize: 16, color: '#A3A3A3' },
});
