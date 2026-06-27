import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';
import { useRegisterUserMutation } from '../../shared/api-client/endpoints';

const roles = [
  { key: 'Student', label: 'Student', description: 'Learn with personalized AI tutoring', color: '#4F46E5' },
  { key: 'Tutor', label: 'Tutor', description: 'Review content & mentor students', color: '#7C3AED' },
  { key: 'Principal', label: 'Principal', description: 'Academic supervision & oversight', color: '#3730A3' },
  { key: 'SuperAdmin', label: 'Super Admin', description: 'Platform governance', color: '#1E1B4B' },
];

interface Props {
  navigation: any;
}

export function RoleSelectionScreen({ navigation }: Props) {
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [password, setPassword] = useState('');
  const [selectedRole, setSelectedRole] = useState('');
  const [error, setError] = useState('');
  const [register, { isLoading }] = useRegisterUserMutation();

  const handleRegister = async () => {
    if (!email || !name || !password || !selectedRole) {
      setError('All fields are required');
      return;
    }
    setError('');
    try {
      const result = await register({ email, name, password, role: selectedRole }).unwrap();
      if (selectedRole === 'Student') {
        navigation.navigate('RegisterStudent', { userId: result.id, name, email });
      } else if (selectedRole === 'Tutor') {
        navigation.navigate('RegisterTutor', { userId: result.id, name, email });
      }
    } catch (err: any) {
      setError(err?.data?.error?.message || 'Registration failed');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Create your account</Text>
      <Text style={styles.subtitle}>Select your role and register</Text>

      <Text style={styles.label}>Full Name</Text>
      <TextInput style={styles.input} placeholder="Enter your name" value={name} onChangeText={setName} placeholderTextColor="#A3A3A3" />
      <Text style={styles.label}>Email</Text>
      <TextInput style={styles.input} placeholder="your@email.com" value={email} onChangeText={setEmail} keyboardType="email-address" autoCapitalize="none" placeholderTextColor="#A3A3A3" />
      <Text style={styles.label}>Password</Text>
      <TextInput style={styles.input} placeholder="Min 6 characters" value={password} onChangeText={setPassword} secureTextEntry placeholderTextColor="#A3A3A3" />

      <Text style={[styles.label, { marginTop: 16 }]}>Select your role</Text>
      {roles.map((role) => (
        <TouchableOpacity
          key={role.key}
          style={[styles.card, { borderLeftColor: role.color }, selectedRole === role.key && styles.cardSelected]}
          onPress={() => setSelectedRole(role.key)}
        >
          <Text style={styles.roleLabel}>{role.label}</Text>
          <Text style={styles.roleDesc}>{role.description}</Text>
        </TouchableOpacity>
      ))}

      {error ? <Text style={styles.error}>{error}</Text> : null}
      <TouchableOpacity style={[styles.button, isLoading && styles.buttonDisabled]} onPress={handleRegister} disabled={isLoading}>
        <Text style={styles.buttonText}>{isLoading ? 'Creating...' : 'Create Account'}</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FAFAFA', padding: 24 },
  title: { fontSize: 22, fontWeight: '600', color: '#171717', marginTop: 20 },
  subtitle: { fontSize: 14, color: '#737373', marginTop: 4, marginBottom: 20 },
  label: { fontSize: 14, fontWeight: '600', color: '#404040', marginBottom: 6, marginTop: 10 },
  input: { backgroundColor: '#FFFFFF', borderWidth: 1, borderColor: '#E5E5E5', borderRadius: 8, padding: 14, fontSize: 16, color: '#171717' },
  card: {
    backgroundColor: '#FFFFFF', borderRadius: 12, padding: 16, marginBottom: 10,
    borderLeftWidth: 4, shadowColor: '#000', shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08, shadowRadius: 4, elevation: 2,
  },
  cardSelected: { borderWidth: 1, borderColor: '#4F46E5', borderLeftWidth: 4 },
  roleLabel: { fontSize: 16, fontWeight: '600', color: '#171717', marginBottom: 2 },
  roleDesc: { fontSize: 13, color: '#737373' },
  error: { color: '#EF4444', fontSize: 14, marginTop: 12 },
  button: { backgroundColor: '#4F46E5', borderRadius: 8, padding: 16, alignItems: 'center', marginTop: 20 },
  buttonDisabled: { backgroundColor: '#A5B4FC' },
  buttonText: { color: '#FFFFFF', fontSize: 16, fontWeight: '600' },
});
