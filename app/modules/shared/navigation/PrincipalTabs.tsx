import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { View, Text } from 'react-native';

const Tab = createBottomTabNavigator();

export function PrincipalTabs() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: '#3730A3' },
        headerTintColor: '#FFFFFF',
        tabBarActiveTintColor: '#3730A3',
        tabBarInactiveTintColor: '#A3A3A3',
      }}
    >
      <Tab.Screen name="Dashboard" component={PlaceholderScreen} options={{ tabBarLabel: 'Home' }} />
      <Tab.Screen name="Tutors" component={PlaceholderScreen} options={{ tabBarLabel: 'Tutors' }} />
      <Tab.Screen name="Students" component={PlaceholderScreen} options={{ tabBarLabel: 'Students' }} />
      <Tab.Screen name="Reports" component={PlaceholderScreen} options={{ tabBarLabel: 'Reports' }} />
    </Tab.Navigator>
  );
}

function PlaceholderScreen() {
  return <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}><Text>Coming Soon</Text></View>;
}
