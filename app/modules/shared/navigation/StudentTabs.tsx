import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { StudentDashboard } from '../../student/dashboard/StudentDashboard';
import { LearningJourney } from '../../student/learning-journey/LearningJourney';

const Tab = createBottomTabNavigator();

export function StudentTabs() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: '#4F46E5' },
        headerTintColor: '#FFFFFF',
        tabBarActiveTintColor: '#4F46E5',
        tabBarInactiveTintColor: '#A3A3A3',
      }}
    >
      <Tab.Screen name="Dashboard" component={StudentDashboard} options={{ tabBarLabel: 'Home' }} />
      <Tab.Screen name="Learning" component={LearningJourney} options={{ tabBarLabel: 'Learn' }} />
      <Tab.Screen name="Assessments" component={PlaceholderScreen} options={{ tabBarLabel: 'Tests' }} />
      <Tab.Screen name="Profile" component={PlaceholderScreen} options={{ tabBarLabel: 'Profile' }} />
    </Tab.Navigator>
  );
}

function PlaceholderScreen() {
  return null;
}
