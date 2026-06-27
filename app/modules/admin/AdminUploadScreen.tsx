import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, ScrollView, Platform, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Card } from '../shared/components/Card';
import { Badge } from '../shared/components/Badge';

export function AdminUploadScreen() {
  const [title, setTitle] = useState('');
  const [subject, setSubject] = useState('');
  const [chapter, setChapter] = useState('');
  const [grade, setGrade] = useState('');
  const [language, setLanguage] = useState('English');
  const [uploading, setUploading] = useState(false);

  const uploadHistory = [
    { id: '1', title: 'Photosynthesis Basics', subject: 'Science', status: 'published', date: '2 days ago' },
    { id: '2', title: 'Algebra Fundamentals', subject: 'Mathematics', status: 'pending_review', date: '1 hour ago' },
    { id: '3', title: 'Grammar Rules', subject: 'English', status: 'processing', date: 'just now' },
  ];

  const handleUpload = () => {
    setUploading(true);
    setTimeout(() => setUploading(false), 2000);
  };

  const statusBadge = (status: string) => {
    const map: Record<string, 'success' | 'warning' | 'info' | 'error'> = {
      published: 'success',
      pending_review: 'warning',
      processing: 'info',
      rejected: 'error',
    };
    return map[status] || 'default';
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <ScrollView style={styles.container} contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
        <Text style={styles.sectionTitle}>Upload New Content</Text>

        <Text style={styles.label}>Title</Text>
        <TextInput style={styles.input} placeholder="e.g. Photosynthesis Basics" value={title} onChangeText={setTitle} placeholderTextColor="#A3A3A3" />

        <Text style={styles.label}>Subject</Text>
        <TextInput style={styles.input} placeholder="e.g. Science" value={subject} onChangeText={setSubject} placeholderTextColor="#A3A3A3" />

        <View style={styles.row}>
          <View style={styles.half}>
            <Text style={styles.label}>Chapter</Text>
            <TextInput style={styles.input} placeholder="Chapter name" value={chapter} onChangeText={setChapter} placeholderTextColor="#A3A3A3" />
          </View>
          <View style={styles.half}>
            <Text style={styles.label}>Grade</Text>
            <TextInput style={styles.input} placeholder="1-12" value={grade} onChangeText={setGrade} keyboardType="numeric" placeholderTextColor="#A3A3A3" />
          </View>
        </View>

        <Text style={styles.label}>Language</Text>
        <TextInput style={styles.input} value={language} onChangeText={setLanguage} placeholderTextColor="#A3A3A3" />

        <TouchableOpacity style={styles.filePicker}>
          <Text style={styles.filePickerIcon}>📁</Text>
          <Text style={styles.filePickerText}>Select PDF File</Text>
          <Text style={styles.filePickerHint}>Max 50MB</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.button, uploading && styles.buttonDisabled]}
          onPress={handleUpload}
          disabled={uploading}
        >
          <Text style={styles.buttonText}>{uploading ? 'Uploading...' : 'Upload & Process'}</Text>
        </TouchableOpacity>

        {uploading && (
          <View style={styles.progressContainer}>
            <View style={styles.progressBar}>
              <View style={[styles.progressFill, { width: '60%' }]} />
            </View>
            <Text style={styles.progressText}>Processing PDF... 60%</Text>
          </View>
        )}

        <Text style={[styles.sectionTitle, { marginTop: 32 }]}>Upload History</Text>
        {uploadHistory.map((item) => (
          <Card key={item.id} style={styles.historyCard}>
            <View style={styles.historyRow}>
              <View style={styles.historyInfo}>
                <Text style={styles.historyTitle}>{item.title}</Text>
                <Text style={styles.historyMeta}>{item.subject} · {item.date}</Text>
              </View>
              <Badge label={item.status} variant={statusBadge(item.status)} />
            </View>
          </Card>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#FAFAFA' },
  container: { flex: 1 },
  content: { padding: 16, paddingBottom: 48 },
  sectionTitle: { fontSize: 18, fontWeight: '600', color: '#171717', marginBottom: 16 },
  label: { fontSize: 14, fontWeight: '600', color: '#404040', marginBottom: 6, marginTop: 12 },
  input: { backgroundColor: '#FFFFFF', borderWidth: 1, borderColor: '#E5E5E5', borderRadius: 8, padding: 14, fontSize: 16, color: '#171717' },
  row: { flexDirection: 'row', gap: 12 },
  half: { flex: 1 },
  filePicker: { borderWidth: 2, borderColor: '#C7D2FE', borderStyle: 'dashed', borderRadius: 12, padding: 32, alignItems: 'center', marginTop: 16, backgroundColor: '#EEF2FF' },
  filePickerIcon: { fontSize: 40, marginBottom: 8 },
  filePickerText: { fontSize: 16, fontWeight: '600', color: '#4F46E5' },
  filePickerHint: { fontSize: 12, color: '#818CF8', marginTop: 4 },
  button: { backgroundColor: '#4F46E5', borderRadius: 8, padding: 16, alignItems: 'center', marginTop: 24 },
  buttonDisabled: { backgroundColor: '#A5B4FC' },
  buttonText: { color: '#FFFFFF', fontSize: 16, fontWeight: '600' },
  progressContainer: { marginTop: 16 },
  progressBar: { height: 6, backgroundColor: '#E5E5E5', borderRadius: 3 },
  progressFill: { height: 6, backgroundColor: '#4F46E5', borderRadius: 3 },
  progressText: { fontSize: 12, color: '#737373', marginTop: 6, textAlign: 'center' },
  historyCard: { padding: 16, marginBottom: 8 },
  historyRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  historyInfo: { flex: 1 },
  historyTitle: { fontSize: 16, fontWeight: '600', color: '#171717' },
  historyMeta: { fontSize: 12, color: '#737373', marginTop: 2 },
});
