import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, ScrollView, KeyboardAvoidingView, Platform, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

interface Props {
  navigation: any;
}

export function RegisterTutorScreen({ navigation }: Props) {
  const [form, setForm] = useState({
    name: '', email: '', phone: '', subjects: '', experienceYears: '',
  });

  const handleSubmit = () => {
    navigation.navigate('Dashboard');
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
    <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={styles.flex}>
    <ScrollView style={styles.container} contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
      <Text style={styles.sectionTitle}>Professional Details</Text>
      <Text style={styles.label}>Full Name *</Text>
      <TextInput style={styles.input} placeholder="Enter your full name" value={form.name} onChangeText={(v) => setForm({ ...form, name: v })} placeholderTextColor="#A3A3A3" />
      <Text style={styles.label}>Email *</Text>
      <TextInput style={styles.input} placeholder="your@email.com" value={form.email} onChangeText={(v) => setForm({ ...form, email: v })} keyboardType="email-address" placeholderTextColor="#A3A3A3" />
      <Text style={styles.label}>Phone Number</Text>
      <TextInput style={styles.input} placeholder="+91 98765 43210" value={form.phone} onChangeText={(v) => setForm({ ...form, phone: v })} keyboardType="phone-pad" placeholderTextColor="#A3A3A3" />
      <Text style={styles.label}>Subjects You Teach *</Text>
      <TextInput style={styles.input} placeholder="e.g. Mathematics, Physics, Chemistry" value={form.subjects} onChangeText={(v) => setForm({ ...form, subjects: v })} placeholderTextColor="#A3A3A3" />
      <Text style={styles.hint}>Separate multiple subjects with commas</Text>
      <Text style={styles.label}>Years of Experience *</Text>
      <TextInput style={styles.input} placeholder="e.g. 5" value={form.experienceYears} onChangeText={(v) => setForm({ ...form, experienceYears: v })} keyboardType="numeric" placeholderTextColor="#A3A3A3" />

      <Text style={styles.sectionTitle}>Document Upload</Text>
      <TouchableOpacity style={styles.uploadBox}>
        <Text style={styles.uploadIcon}>📄</Text>
        <Text style={styles.uploadText}>Upload Degree Certificate (PDF)</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.uploadBox}>
        <Text style={styles.uploadIcon}>📄</Text>
        <Text style={styles.uploadText}>Upload Teaching Certification (PDF)</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.button} onPress={handleSubmit}>
        <Text style={styles.buttonText}>Submit for Verification</Text>
      </TouchableOpacity>
    </ScrollView>
    </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  safeArea: { flex: 1, backgroundColor: '#FAFAFA' },
  container: { flex: 1, backgroundColor: '#FAFAFA' },
  content: { padding: 24, paddingBottom: 48 },
  sectionTitle: { fontSize: 18, fontWeight: '600', color: '#171717', marginBottom: 16, marginTop: 8 },
  label: { fontSize: 14, fontWeight: '600', color: '#404040', marginBottom: 6, marginTop: 12 },
  input: { backgroundColor: '#FFFFFF', borderWidth: 1, borderColor: '#E5E5E5', borderRadius: 8, padding: 14, fontSize: 16, color: '#171717' },
  hint: { fontSize: 12, color: '#A3A3A3', marginTop: 4 },
  uploadBox: {
    borderWidth: 1, borderColor: '#C7D2FE', borderStyle: 'dashed',
    borderRadius: 12, padding: 24, alignItems: 'center', marginTop: 12, backgroundColor: '#EEF2FF',
  },
  uploadIcon: { fontSize: 32, marginBottom: 8 },
  uploadText: { fontSize: 14, color: '#4F46E5', fontWeight: '500' },
  button: { backgroundColor: '#7C3AED', borderRadius: 8, padding: 16, alignItems: 'center', marginTop: 32 },
  buttonText: { color: '#FFFFFF', fontSize: 16, fontWeight: '600' },
});
