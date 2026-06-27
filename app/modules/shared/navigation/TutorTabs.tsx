import React from 'react';
import { View, Text } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { TutorDashboard } from '../../tutor/dashboard/TutorDashboard';

const Tab = createBottomTabNavigator();

function PlaceholderScreen({ route }: any) {
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#FAFAFA' }}>
      <Text style={{ fontSize: 18, color: '#737373' }}>{route.name}</Text>
      <Text style={{ fontSize: 14, color: '#A3A3A3', marginTop: 8 }}>Coming Soon</Text>
    </View>
  );
}

export function TutorTabs() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: '#7C3AED' },
        headerTintColor: '#FFFFFF',
        tabBarActiveTintColor: '#7C3AED',
        tabBarInactiveTintColor: '#A3A3A3',
      }}
    >
      <Tab.Screen name="Dashboard" component={TutorDashboard} options={{ tabBarLabel: 'Home' }} />
      <Tab.Screen name="Reviews" component={PlaceholderScreen} options={{ tabBarLabel: 'Reviews' }} />
      <Tab.Screen name="Students" component={PlaceholderScreen} options={{ tabBarLabel: 'Students' }} />
      <Tab.Screen name="Profile" component={PlaceholderScreen} options={{ tabBarLabel: 'Profile' }} />
    </Tab.Navigator>
  );
}
