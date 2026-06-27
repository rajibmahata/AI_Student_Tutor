import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, ScrollView, KeyboardAvoidingView, Platform, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

interface Props {
  navigation: any;
}

export function RegisterStudentScreen({ navigation }: Props) {
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({
    name: '', age: '', gender: '', grade: '', school: '',
    country: 'India', state: '', district: '', address: '',
    preferredLanguage: 'English', learningStyle: 'Visual',
  });

  const handleNext = () => {
    if (step < 3) setStep(step + 1);
  };

  const handleSubmit = () => {
    navigation.navigate('Dashboard');
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
    <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={styles.flex}>
    <ScrollView style={styles.container} contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
      <View style={styles.stepIndicator}>
        {[1, 2, 3].map((s) => (
          <View key={s} style={[styles.stepDot, s <= step && styles.stepDotActive]} />
        ))}
      </View>

      {step === 1 && (
        <>
          <Text style={styles.sectionTitle}>Personal Information</Text>
          <Text style={styles.label}>Full Name *</Text>
          <TextInput style={styles.input} placeholder="Enter your full name" value={form.name} onChangeText={(v) => setForm({ ...form, name: v })} placeholderTextColor="#A3A3A3" />
          <View style={styles.row}>
            <View style={styles.half}>
              <Text style={styles.label}>Age *</Text>
              <TextInput style={styles.input} placeholder="Age" value={form.age} onChangeText={(v) => setForm({ ...form, age: v })} keyboardType="numeric" placeholderTextColor="#A3A3A3" />
            </View>
            <View style={styles.half}>
              <Text style={styles.label}>Gender *</Text>
              <TextInput style={styles.input} placeholder="Gender" value={form.gender} onChangeText={(v) => setForm({ ...form, gender: v })} placeholderTextColor="#A3A3A3" />
            </View>
          </View>
          <Text style={styles.label}>Grade/Class *</Text>
          <TextInput style={styles.input} placeholder="e.g. 10" value={form.grade} onChangeText={(v) => setForm({ ...form, grade: v })} keyboardType="numeric" placeholderTextColor="#A3A3A3" />
          <Text style={styles.label}>School *</Text>
          <TextInput style={styles.input} placeholder="School name" value={form.school} onChangeText={(v) => setForm({ ...form, school: v })} placeholderTextColor="#A3A3A3" />
        </>
      )}

      {step === 2 && (
        <>
          <Text style={styles.sectionTitle}>Location Information</Text>
          <Text style={styles.label}>Country</Text>
          <TextInput style={styles.input} value={form.country} onChangeText={(v) => setForm({ ...form, country: v })} placeholderTextColor="#A3A3A3" />
          <Text style={styles.label}>State *</Text>
          <TextInput style={styles.input} placeholder="e.g. West Bengal" value={form.state} onChangeText={(v) => setForm({ ...form, state: v })} placeholderTextColor="#A3A3A3" />
          <Text style={styles.label}>District</Text>
          <TextInput style={styles.input} placeholder="e.g. Kolkata" value={form.district} onChangeText={(v) => setForm({ ...form, district: v })} placeholderTextColor="#A3A3A3" />
          <Text style={styles.label}>Address</Text>
          <TextInput style={[styles.input, styles.multiline]} placeholder="Full address" value={form.address} onChangeText={(v) => setForm({ ...form, address: v })} multiline numberOfLines={3} placeholderTextColor="#A3A3A3" />
        </>
      )}

      {step === 3 && (
        <>
          <Text style={styles.sectionTitle}>Learning Preferences</Text>
          <Text style={styles.label}>Preferred Language</Text>
          <TextInput style={styles.input} value={form.preferredLanguage} onChangeText={(v) => setForm({ ...form, preferredLanguage: v })} placeholderTextColor="#A3A3A3" />
          <Text style={styles.label}>Learning Style</Text>
          <TextInput style={styles.input} value={form.learningStyle} onChangeText={(v) => setForm({ ...form, learningStyle: v })} placeholderTextColor="#A3A3A3" />
          <Text style={styles.hint}>AI will personalize all content based on your language and learning style.</Text>
        </>
      )}

      <TouchableOpacity
        style={styles.button}
        onPress={step < 3 ? handleNext : handleSubmit}
      >
        <Text style={styles.buttonText}>{step < 3 ? 'Next' : 'Create Account'}</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.backButton} onPress={() => step > 1 && setStep(step - 1)}>
        <Text style={styles.backText}>{step > 1 ? 'Back' : ''}</Text>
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
  stepIndicator: { flexDirection: 'row', justifyContent: 'center', gap: 8, marginBottom: 24 },
  stepDot: { width: 10, height: 10, borderRadius: 5, backgroundColor: '#E5E5E5' },
  stepDotActive: { backgroundColor: '#4F46E5', width: 24 },
  sectionTitle: { fontSize: 18, fontWeight: '600', color: '#171717', marginBottom: 16 },
  label: { fontSize: 14, fontWeight: '600', color: '#404040', marginBottom: 6, marginTop: 12 },
  input: { backgroundColor: '#FFFFFF', borderWidth: 1, borderColor: '#E5E5E5', borderRadius: 8, padding: 14, fontSize: 16, color: '#171717' },
  multiline: { minHeight: 80, textAlignVertical: 'top' },
  row: { flexDirection: 'row', gap: 12 },
  half: { flex: 1 },
  hint: { fontSize: 13, color: '#737373', marginTop: 12, fontStyle: 'italic' },
  button: { backgroundColor: '#4F46E5', borderRadius: 8, padding: 16, alignItems: 'center', marginTop: 32 },
  buttonText: { color: '#FFFFFF', fontSize: 16, fontWeight: '600' },
  backButton: { marginTop: 12, alignItems: 'center' },
  backText: { color: '#4F46E5', fontSize: 14 },
});
