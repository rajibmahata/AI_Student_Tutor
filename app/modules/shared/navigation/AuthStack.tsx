import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { LoginScreen } from '../../auth/screens/LoginScreen';
import { RegisterStudentScreen } from '../../student/screens/RegisterStudentScreen';
import { RegisterTutorScreen } from '../../tutor/screens/RegisterTutorScreen';
import { RoleSelectionScreen } from '../../auth/screens/RoleSelectionScreen';

const Stack = createNativeStackNavigator();

export function AuthStack() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: '#4F46E5' },
        headerTintColor: '#FFFFFF',
        headerTitleStyle: { fontWeight: '600' },
      }}
    >
      <Stack.Screen name="Login" component={LoginScreen} options={{ title: 'AI Student Tutor' }} />
      <Stack.Screen name="RoleSelection" component={RoleSelectionScreen} options={{ title: 'Choose Your Role' }} />
      <Stack.Screen name="RegisterStudent" component={RegisterStudentScreen} options={{ title: 'Student Registration' }} />
      <Stack.Screen name="RegisterTutor" component={RegisterTutorScreen} options={{ title: 'Tutor Registration' }} />
    </Stack.Navigator>
  );
}
