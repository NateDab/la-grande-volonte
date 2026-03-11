import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, SafeAreaView } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation, useRoute } from '@react-navigation/native';
import { COLORS, FONTS, SPACING, RADIUS, SHADOWS } from '../../constants/design';
import { Domain, Level } from '../../types';

const LEVEL_DOMAINS: Record<number, { domain: Domain; name: string; emoji: string; count: number; color: string }[]> = {
  1: [{ domain: 'general', name: 'Toutes les catégories', emoji: '📚', count: 300, color: COLORS.level1 }],
  2: [{ domain: 'general', name: 'Hébreu quotidien', emoji: '🏙️', count: 1200, color: COLORS.level2 }],
  3: [
    { domain: 'medicine', name: 'Médecine', emoji: '🏥', count: 350, color: '#EF4444' },
    { domain: 'law', name: 'Droit', emoji: '⚖️', count: 320, color: '#8B5CF6' },
    { domain: 'business', name: 'Comptabilité / Business', emoji: '📊', count: 330, color: '#F59E0B' },
  ],
};

export default function CategorySelectScreen() {
  const navigation = useNavigation<any>();
  const route = useRoute<any>();
  const { level } = route.params as { level: Level };
  const domains = LEVEL_DOMAINS[level] || [];

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.back}>
          <Ionicons name="arrow-back" size={24} color={COLORS.text} />
        </TouchableOpacity>
        <Text style={styles.title}>Niveau {level}</Text>
      </View>
      <ScrollView contentContainerStyle={styles.scroll}>
        {domains.map(d => (
          <TouchableOpacity
            key={d.domain}
            style={styles.card}
            onPress={() => navigation.navigate('Session', { level, domain: d.domain, mode: 'daily' })}
            activeOpacity={0.85}
          >
            <View style={[styles.emoji, { backgroundColor: d.color + '20' }]}>
              <Text style={{ fontSize: 36 }}>{d.emoji}</Text>
            </View>
            <View style={styles.info}>
              <Text style={styles.name}>{d.name}</Text>
              <Text style={styles.count}>{d.count} mots</Text>
            </View>
            <Ionicons name="chevron-forward" size={20} color={COLORS.textMuted} />
          </TouchableOpacity>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  header: { flexDirection: 'row', alignItems: 'center', padding: SPACING.base, gap: SPACING.sm, paddingTop: SPACING.xl },
  back: { padding: SPACING.xs },
  title: { fontSize: FONTS.xl, fontWeight: '700', color: COLORS.text },
  scroll: { padding: SPACING.base, gap: SPACING.sm },
  card: {
    backgroundColor: COLORS.white, borderRadius: RADIUS.xl,
    padding: SPACING.base, flexDirection: 'row', alignItems: 'center', gap: SPACING.md,
    ...SHADOWS.sm,
  },
  emoji: { width: 60, height: 60, borderRadius: RADIUS.lg, alignItems: 'center', justifyContent: 'center' },
  info: { flex: 1 },
  name: { fontSize: FONTS.lg, fontWeight: '700', color: COLORS.text },
  count: { fontSize: FONTS.sm, color: COLORS.textSecondary },
});
