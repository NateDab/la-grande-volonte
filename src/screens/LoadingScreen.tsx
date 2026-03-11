import React from 'react';
import { View, Text, StyleSheet, ActivityIndicator } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { COLORS, FONTS } from '../constants/design';

export default function LoadingScreen() {
  return (
    <LinearGradient colors={[COLORS.primary, COLORS.primaryLight]} style={styles.container}>
      <Text style={styles.star}>✡</Text>
      <Text style={styles.title}>הרצון הגדול</Text>
      <Text style={styles.subtitle}>La Grande Volonté</Text>
      <ActivityIndicator color="rgba(255,255,255,0.8)" style={{ marginTop: 32 }} />
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  star: { fontSize: 60, marginBottom: 16 },
  title: { fontSize: 32, fontWeight: '700', color: '#fff', marginBottom: 8 },
  subtitle: { fontSize: 18, color: 'rgba(255,255,255,0.8)', letterSpacing: 2 },
});
