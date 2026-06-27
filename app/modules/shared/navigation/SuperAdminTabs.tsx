import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { View, Text } from 'react-native';

const Tab = createBottomTabNavigator();

export function SuperAdminTabs() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: '#1E1B4B' },
        headerTintColor: '#FFFFFF',
        tabBarActiveTintColor: '#1E1B4B',
        tabBarInactiveTintColor: '#A3A3A3',
      }}
    >
      <Tab.Screen name="Dashboard" component={PlaceholderScreen} options={{ tabBarLabel: 'Home' }} />
      <Tab.Screen name="Institutions" component={PlaceholderScreen} options={{ tabBarLabel: 'Orgs' }} />
      <Tab.Screen name="Users" component={PlaceholderScreen} options={{ tabBarLabel: 'Users' }} />
      <Tab.Screen name="Approvals" component={PlaceholderScreen} options={{ tabBarLabel: 'Approve' }} />
    </Tab.Navigator>
  );
}

function PlaceholderScreen() {
  return <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}><Text>Coming Soon</Text></View>;
}
