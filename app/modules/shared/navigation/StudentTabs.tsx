import React from 'react';
import { Text, View } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { StudentDashboard } from '../../student/dashboard/StudentDashboard';
import { LearningJourney } from '../../student/learning-journey/LearningJourney';
import { AssessmentScreen } from '../../student/assessments/AssessmentScreen';

const Tab = createBottomTabNavigator();

function PlaceholderScreen({ route }: any) {
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#FAFAFA' }}>
      <Text style={{ fontSize: 18, color: '#737373' }}>{route.name}</Text>
      <Text style={{ fontSize: 14, color: '#A3A3A3', marginTop: 8 }}>Coming Soon</Text>
    </View>
  );
}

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
      <Tab.Screen name="Assessments" component={AssessmentScreen} options={{ tabBarLabel: 'Tests' }} />
      <Tab.Screen name="Profile" component={PlaceholderScreen} options={{ tabBarLabel: 'Profile' }} />
    </Tab.Navigator>
  );
}
