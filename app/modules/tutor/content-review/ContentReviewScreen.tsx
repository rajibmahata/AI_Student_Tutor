import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, ScrollView, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Card } from '../../shared/components/Card';
import { Badge } from '../../shared/components/Badge';

export function ContentReviewScreen() {
  const [editing, setEditing] = useState(false);
  const [editedContent, setEditedContent] = useState('');

  const pendingReviews = [
    { id: '1', title: 'Photosynthesis Basics', subject: 'Science', chapter: 'Biology', generated: '2 hours ago', aiContent: 'Photosynthesis is the process by which green plants and some other organisms use sunlight to synthesize foods with the help of chlorophyll. The process can be summarized as: 6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂. This process is fundamental to life on Earth as it produces oxygen and forms the base of the food chain.' },
    { id: '2', title: 'Algebra Fundamentals', subject: 'Mathematics', chapter: 'Algebra', generated: '5 hours ago', aiContent: 'Algebra is a branch of mathematics dealing with symbols and the rules for manipulating those symbols. In elementary algebra, those symbols represent quantities without fixed values, known as variables. Key concepts include: Expressions, Equations, Polynomials, and Functions.' },
  ];

  const [selectedReview, setSelectedReview] = useState<typeof pendingReviews[0] | null>(null);

  const handleApprove = (id: string) => {
    setSelectedReview(null);
  };

  const handleReject = (id: string) => {
    setSelectedReview(null);
  };

  const handleModify = (item: typeof pendingReviews[0]) => {
    setEditing(true);
    setEditedContent(item.aiContent);
    setSelectedReview(item);
  };

  if (selectedReview && editing) {
    return (
      <SafeAreaView style={styles.safeArea} edges={['top']}>
        <ScrollView style={styles.container} contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
          <TouchableOpacity onPress={() => { setEditing(false); setSelectedReview(null); }}>
            <Text style={styles.backLink}>← Back to reviews</Text>
          </TouchableOpacity>

          <Text style={styles.sectionTitle}>Edit Lesson Content</Text>
          <Text style={styles.subtitle}>{selectedReview.title}</Text>

          <Text style={styles.label}>AI-Generated Content (editable)</Text>
          <TextInput
            style={[styles.input, styles.editorArea]}
            value={editedContent}
            onChangeText={setEditedContent}
            multiline
            numberOfLines={10}
            textAlignVertical="top"
          />

          <TouchableOpacity
            style={styles.approveButton}
            onPress={() => handleApprove(selectedReview.id)}
          >
            <Text style={styles.approveText}>Save & Approve</Text>
          </TouchableOpacity>
        </ScrollView>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <ScrollView style={styles.container} contentContainerStyle={styles.content}>
        <View style={styles.header}>
          <Text style={styles.title}>Content Review</Text>
          <Badge label={`${pendingReviews.length} pending`} variant="warning" />
        </View>

        {selectedReview ? (
          <>
            <TouchableOpacity onPress={() => setSelectedReview(null)}>
              <Text style={styles.backLink}>← Back to queue</Text>
            </TouchableOpacity>

            <Card style={styles.reviewCard}>
              <Text style={styles.reviewTitle}>{selectedReview.title}</Text>
              <Text style={styles.reviewMeta}>{selectedReview.subject} · {selectedReview.chapter} · Generated {selectedReview.generated}</Text>
            </Card>

            <Text style={styles.sectionTitle}>Original Content</Text>
            <Card style={styles.contentCard}>
              <Text style={styles.contentText}>Original PDF has been extracted. {selectedReview.aiContent.substring(0, 150)}...</Text>
            </Card>

            <Text style={styles.sectionTitle}>AI-Generated Lesson</Text>
            <Card style={styles.contentCard}>
              <Text style={styles.contentText}>{selectedReview.aiContent}</Text>
            </Card>

            <View style={styles.actions}>
              <TouchableOpacity style={styles.approveButton} onPress={() => handleApprove(selectedReview.id)}>
                <Text style={styles.approveText}>Approve</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.modifyButton} onPress={() => handleModify(selectedReview)}>
                <Text style={styles.modifyText}>Modify</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.rejectButton} onPress={() => handleReject(selectedReview.id)}>
                <Text style={styles.rejectText}>Reject</Text>
              </TouchableOpacity>
            </View>
          </>
        ) : (
          <>
            <Text style={styles.sectionTitle}>Pending Reviews</Text>
            {pendingReviews.map((item) => (
              <Card key={item.id} style={styles.pendingCard}>
                <TouchableOpacity onPress={() => setSelectedReview(item)}>
                  <View style={styles.pendingRow}>
                    <View style={styles.pendingInfo}>
                      <Text style={styles.pendingTitle}>{item.title}</Text>
                      <Text style={styles.pendingMeta}>{item.subject} · {item.chapter}</Text>
                      <Text style={styles.pendingDate}>Generated {item.generated}</Text>
                    </View>
                    <Text style={styles.arrow}>→</Text>
                  </View>
                </TouchableOpacity>
              </Card>
            ))}
          </>
        )}

        <Text style={[styles.sectionTitle, { marginTop: 32 }]}>Review History</Text>
        <Card>
          <Text style={styles.emptyText}>No previous reviews</Text>
        </Card>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#FAFAFA' },
  container: { flex: 1 },
  content: { padding: 16, paddingBottom: 48 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 },
  title: { fontSize: 22, fontWeight: '600', color: '#171717' },
  sectionTitle: { fontSize: 16, fontWeight: '600', color: '#404040', marginBottom: 12, marginTop: 20 },
  subtitle: { fontSize: 14, color: '#737373', marginBottom: 12 },
  backLink: { fontSize: 14, color: '#4F46E5', marginBottom: 16 },
  label: { fontSize: 14, fontWeight: '600', color: '#404040', marginBottom: 6 },
  input: { backgroundColor: '#FFFFFF', borderWidth: 1, borderColor: '#E5E5E5', borderRadius: 8, padding: 14, fontSize: 16, color: '#171717' },
  editorArea: { minHeight: 200 },
  reviewCard: { padding: 16, marginBottom: 12 },
  reviewTitle: { fontSize: 18, fontWeight: '600', color: '#171717' },
  reviewMeta: { fontSize: 13, color: '#737373', marginTop: 4 },
  contentCard: { padding: 16, marginBottom: 12 },
  contentText: { fontSize: 15, lineHeight: 24, color: '#404040' },
  actions: { flexDirection: 'row', gap: 10, marginTop: 8 },
  approveButton: { flex: 2, backgroundColor: '#10B981', borderRadius: 8, padding: 14, alignItems: 'center' },
  approveText: { color: '#FFFFFF', fontSize: 15, fontWeight: '600' },
  modifyButton: { flex: 1, backgroundColor: '#F59E0B', borderRadius: 8, padding: 14, alignItems: 'center' },
  modifyText: { color: '#FFFFFF', fontSize: 15, fontWeight: '600' },
  rejectButton: { flex: 1, backgroundColor: '#EF4444', borderRadius: 8, padding: 14, alignItems: 'center' },
  rejectText: { color: '#FFFFFF', fontSize: 15, fontWeight: '600' },
  pendingCard: { padding: 16, marginBottom: 8 },
  pendingRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  pendingInfo: { flex: 1 },
  pendingTitle: { fontSize: 16, fontWeight: '600', color: '#171717' },
  pendingMeta: { fontSize: 13, color: '#737373', marginTop: 2 },
  pendingDate: { fontSize: 12, color: '#A3A3A3', marginTop: 4 },
  arrow: { fontSize: 20, color: '#A3A3A3' },
  emptyText: { fontSize: 14, color: '#A3A3A3', fontStyle: 'italic', textAlign: 'center', padding: 16 },
});
