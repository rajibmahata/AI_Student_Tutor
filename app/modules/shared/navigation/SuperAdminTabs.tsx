import React from 'react';
import { View, Text } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

const Tab = createBottomTabNavigator();

function PlaceholderScreen({ route }: any) {
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#FAFAFA' }}>
      <Text style={{ fontSize: 18, color: '#737373' }}>{route.name}</Text>
      <Text style={{ fontSize: 14, color: '#A3A3A3', marginTop: 8 }}>Coming Soon</Text>
    </View>
  );
}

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
