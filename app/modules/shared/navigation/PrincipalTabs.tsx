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
