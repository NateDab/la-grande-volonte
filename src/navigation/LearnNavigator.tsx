import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { LearnStackParamList } from '../types';
import LevelSelectScreen from '../screens/learn/LevelSelectScreen';
import CategorySelectScreen from '../screens/learn/CategorySelectScreen';
import SessionScreen from '../screens/learn/SessionScreen';
import ResultScreen from '../screens/learn/ResultScreen';

const Stack = createNativeStackNavigator<LearnStackParamList>();

export default function LearnNavigator() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="LevelSelect" component={LevelSelectScreen} />
      <Stack.Screen name="CategorySelect" component={CategorySelectScreen} />
      <Stack.Screen name="Session" component={SessionScreen} />
      <Stack.Screen name="Result" component={ResultScreen} />
    </Stack.Navigator>
  );
}
