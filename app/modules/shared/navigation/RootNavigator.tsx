import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useAppSelector } from '../store/store';

import { AuthStack } from './AuthStack';
import { StudentTabs } from './StudentTabs';
import { TutorTabs } from './TutorTabs';
import { PrincipalTabs } from './PrincipalTabs';
import { SuperAdminTabs } from './SuperAdminTabs';

const RootStack = createNativeStackNavigator();

function AuthenticatedNavigator() {
  const role = useAppSelector((state) => state.auth.role);

  const getRoleStack = () => {
    switch (role) {
      case 'Student': return <StudentTabs />;
      case 'Tutor': return <TutorTabs />;
      case 'Principal': return <PrincipalTabs />;
      case 'SuperAdmin': return <SuperAdminTabs />;
      default: return <AuthStack />;
    }
  };

  return (
    <RootStack.Navigator screenOptions={{ headerShown: false }}>
      <RootStack.Screen name="Main">{() => getRoleStack()}</RootStack.Screen>
    </RootStack.Navigator>
  );
}

export function RootNavigator() {
  const isAuthenticated = useAppSelector((state) => state.auth.isAuthenticated);

  return (
    <NavigationContainer>
      {isAuthenticated ? <AuthenticatedNavigator /> : <AuthStack />}
    </NavigationContainer>
  );
}
