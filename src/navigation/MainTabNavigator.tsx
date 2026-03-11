// ============================================================
// MAIN TAB NAVIGATOR — La Grande Volonté
// ============================================================
import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, FONTS, RADIUS, SHADOWS } from '../constants/design';
import { MainTabParamList } from '../types';
import HomeScreen from '../screens/home/HomeScreen';
import LearnNavigator from './LearnNavigator';
import ProgressScreen from '../screens/home/ProgressScreen';
import SocialScreen from '../screens/social/SocialScreen';
import ProfileScreen from '../screens/profile/ProfileScreen';

const Tab = createBottomTabNavigator<MainTabParamList>();

const TAB_ICONS: Record<string, { active: string; inactive: string }> = {
  Home: { active: 'home', inactive: 'home-outline' },
  Learn: { active: 'book', inactive: 'book-outline' },
  Progress: { active: 'bar-chart', inactive: 'bar-chart-outline' },
  Social: { active: 'people', inactive: 'people-outline' },
  Profile: { active: 'person', inactive: 'person-outline' },
};

const TAB_LABELS: Record<string, string> = {
  Home: 'Accueil',
  Learn: 'Apprendre',
  Progress: 'Progrès',
  Social: 'Amis',
  Profile: 'Profil',
};

export default function MainTabNavigator() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarShowLabel: true,
        tabBarStyle: styles.tabBar,
        tabBarActiveTintColor: COLORS.primary,
        tabBarInactiveTintColor: COLORS.textMuted,
        tabBarLabelStyle: styles.label,
        tabBarIcon: ({ focused, color, size }) => {
          const icons = TAB_ICONS[route.name] || { active: 'ellipse', inactive: 'ellipse-outline' };
          return (
            <View style={[styles.iconContainer, focused && styles.iconActive]}>
              <Ionicons
                name={(focused ? icons.active : icons.inactive) as any}
                size={22}
                color={color}
              />
            </View>
          );
        },
        tabBarLabel: ({ color }) => (
          <Text style={[styles.label, { color }]}>
            {TAB_LABELS[route.name]}
          </Text>
        ),
      })}
    >
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Learn" component={LearnNavigator} />
      <Tab.Screen name="Progress" component={ProgressScreen} />
      <Tab.Screen name="Social" component={SocialScreen} />
      <Tab.Screen name="Profile" component={ProfileScreen} />
    </Tab.Navigator>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    backgroundColor: COLORS.white,
    borderTopWidth: 0,
    height: 80,
    paddingBottom: 12,
    paddingTop: 8,
    ...SHADOWS.md,
  },
  iconContainer: {
    width: 40,
    height: 32,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: RADIUS.md,
  },
  iconActive: {
    backgroundColor: COLORS.primaryLighter,
  },
  label: {
    fontSize: FONTS.xs,
    fontWeight: '500',
    marginTop: 2,
  },
});
