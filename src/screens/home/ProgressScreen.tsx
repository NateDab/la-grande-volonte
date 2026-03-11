// ============================================================
// PROGRESS SCREEN — La Grande Volonté
// ============================================================
import React, { useEffect, useState } from 'react';
import {
  View, Text, StyleSheet, ScrollView, SafeAreaView, Dimensions,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useAuth } from '../../services/AuthContext';
import { getUserStats } from '../../services/repetition';
import { COLORS, FONTS, SPACING, RADIUS, SHADOWS, getXpLevel, getXpProgress } from '../../constants/design';

const { width } = Dimensions.get('window');

export default function ProgressScreen() {
  const { profile } = useAuth();
  const [stats, setStats] = useState({ total: 0, new: 0, learning: 0, acquired: 0, superMemory: 0 });

  useEffect(() => {
    if (profile?.uid) getUserStats(profile.uid).then(setStats);
  }, [profile?.uid]);

  const xp = profile?.xp || 0;
  const level = getXpLevel(xp);
  const xpProgress = getXpProgress(xp);

  // Simple pie chart using colored bars
  const totalNonZero = Math.max(stats.total, 1);
  const segments = [
    { label: 'Nouveaux', value: stats.new, color: COLORS.textMuted },
    { label: 'En apprentissage', value: stats.learning, color: COLORS.primary },
    { label: 'Acquis', value: stats.acquired, color: COLORS.success },
    { label: 'Super Mémoire', value: stats.superMemory, color: COLORS.accent },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <LinearGradient colors={[COLORS.primary, COLORS.primaryLight]} style={styles.header}>
          <Text style={styles.headerTitle}>Mes Progrès</Text>
          <Text style={styles.headerSub}>הַתַּקְדְּמוּת שֶׁלִּי</Text>

          {/* XP Level */}
          <View style={styles.levelCard}>
            <View style={styles.levelLeft}>
              <Text style={styles.levelText}>Niveau {level}</Text>
              <Text style={styles.xpText}>{xp} XP total</Text>
            </View>
            <View style={styles.levelRight}>
              <Text style={styles.streakText}>🔥 {profile?.streak || 0} jours</Text>
            </View>
          </View>

          <View style={styles.xpBarContainer}>
            <View style={styles.xpBar}>
              <View style={[styles.xpFill, { width: `${xpProgress * 100}%` }]} />
            </View>
            <Text style={styles.xpHint}>{Math.round(xpProgress * 100)}% vers niveau {level + 1}</Text>
          </View>
        </LinearGradient>

        <View style={styles.body}>
          {/* Vocabulary pie */}
          <View style={styles.card}>
            <Text style={styles.cardTitle}>Vocabulaire appris</Text>
            <Text style={styles.totalWords}>{stats.total} mots</Text>

            {/* Visual bar chart */}
            <View style={styles.barChart}>
              {segments.map((seg, i) => (
                <View key={i} style={styles.barRow}>
                  <View style={[styles.barDot, { backgroundColor: seg.color }]} />
                  <Text style={styles.barLabel}>{seg.label}</Text>
                  <View style={styles.barTrack}>
                    <View style={[styles.barFill, {
                      backgroundColor: seg.color,
                      width: `${(seg.value / totalNonZero) * 100}%`
                    }]} />
                  </View>
                  <Text style={[styles.barValue, { color: seg.color }]}>{seg.value}</Text>
                </View>
              ))}
            </View>
          </View>

          {/* Streak calendar placeholder */}
          <View style={styles.card}>
            <Text style={styles.cardTitle}>Série d'apprentissage</Text>
            <View style={styles.streakDisplay}>
              <Text style={styles.streakBig}>🔥 {profile?.streak || 0}</Text>
              <Text style={styles.streakDays}>jours consécutifs</Text>
            </View>
            <Text style={styles.streakMsg}>
              {(profile?.streak || 0) >= 7
                ? 'Impressionnant ! Continue cette série !'
                : 'Reviens chaque jour pour maintenir ta série !'}
            </Text>
          </View>

          {/* Levels progress */}
          <View style={styles.card}>
            <Text style={styles.cardTitle}>Progression par niveau</Text>
            {[
              { num: 1, name: 'Fondations', total: 300, color: COLORS.level1 },
              { num: 2, name: 'Quotidien', total: 1200, color: COLORS.level2 },
              { num: 3, name: 'Professionnel', total: 1000, color: COLORS.level3 },
            ].map(lvl => {
              const learned = Math.min(stats.total, lvl.total); // simplified
              const pct = Math.round((learned / lvl.total) * 100);
              return (
                <View key={lvl.num} style={styles.levelRow}>
                  <View style={[styles.lvlDot, { backgroundColor: lvl.color }]}>
                    <Text style={styles.lvlDotText}>{lvl.num}</Text>
                  </View>
                  <View style={styles.lvlInfo}>
                    <View style={styles.lvlHeader}>
                      <Text style={styles.lvlName}>{lvl.name}</Text>
                      <Text style={[styles.lvlPct, { color: lvl.color }]}>{pct}%</Text>
                    </View>
                    <View style={styles.lvlBar}>
                      <View style={[styles.lvlFill, { backgroundColor: lvl.color, width: `${pct}%` }]} />
                    </View>
                    <Text style={styles.lvlCount}>{learned} / {lvl.total} mots</Text>
                  </View>
                </View>
              );
            })}
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  header: { paddingTop: SPACING.xl, paddingHorizontal: SPACING['2xl'], paddingBottom: SPACING['3xl'] },
  headerTitle: { fontSize: FONTS['2xl'], fontWeight: '700', color: COLORS.white },
  headerSub: { fontSize: FONTS.base, color: 'rgba(255,255,255,0.7)', marginBottom: SPACING.lg },
  levelCard: {
    backgroundColor: 'rgba(255,255,255,0.15)', borderRadius: RADIUS.xl,
    padding: SPACING.md, flexDirection: 'row', alignItems: 'center',
    justifyContent: 'space-between', marginBottom: SPACING.sm,
  },
  levelLeft: {},
  levelText: { fontSize: FONTS.xl, fontWeight: '700', color: COLORS.white },
  xpText: { fontSize: FONTS.sm, color: 'rgba(255,255,255,0.8)' },
  levelRight: {},
  streakText: { fontSize: FONTS.lg, fontWeight: '600', color: COLORS.white },
  xpBarContainer: { gap: SPACING.xs },
  xpBar: { height: 8, backgroundColor: 'rgba(255,255,255,0.3)', borderRadius: RADIUS.full, overflow: 'hidden' },
  xpFill: { height: '100%', backgroundColor: COLORS.white, borderRadius: RADIUS.full },
  xpHint: { fontSize: FONTS.xs, color: 'rgba(255,255,255,0.7)' },
  body: { padding: SPACING.base, marginTop: -SPACING.xl, gap: SPACING.md, paddingBottom: SPACING['3xl'] },
  card: { backgroundColor: COLORS.white, borderRadius: RADIUS['2xl'], padding: SPACING.xl, ...SHADOWS.sm },
  cardTitle: { fontSize: FONTS.lg, fontWeight: '700', color: COLORS.text, marginBottom: SPACING.md },
  totalWords: { fontSize: FONTS['3xl'], fontWeight: '700', color: COLORS.primary, textAlign: 'center', marginBottom: SPACING.lg },
  barChart: { gap: SPACING.sm },
  barRow: { flexDirection: 'row', alignItems: 'center', gap: SPACING.sm },
  barDot: { width: 10, height: 10, borderRadius: 5 },
  barLabel: { fontSize: FONTS.sm, color: COLORS.textSecondary, width: 110 },
  barTrack: { flex: 1, height: 8, backgroundColor: COLORS.background, borderRadius: RADIUS.full, overflow: 'hidden' },
  barFill: { height: '100%', borderRadius: RADIUS.full, minWidth: 4 },
  barValue: { fontSize: FONTS.sm, fontWeight: '700', width: 30, textAlign: 'right' },
  streakDisplay: { alignItems: 'center', marginBottom: SPACING.sm },
  streakBig: { fontSize: FONTS['4xl'], fontWeight: '700' },
  streakDays: { fontSize: FONTS.base, color: COLORS.textSecondary },
  streakMsg: { fontSize: FONTS.sm, color: COLORS.textMuted, textAlign: 'center', fontStyle: 'italic' },
  levelRow: { flexDirection: 'row', alignItems: 'center', gap: SPACING.md, marginBottom: SPACING.md },
  lvlDot: { width: 40, height: 40, borderRadius: RADIUS.md, alignItems: 'center', justifyContent: 'center' },
  lvlDotText: { color: COLORS.white, fontWeight: '700' },
  lvlInfo: { flex: 1 },
  lvlHeader: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: SPACING.xs },
  lvlName: { fontSize: FONTS.base, fontWeight: '600', color: COLORS.text },
  lvlPct: { fontSize: FONTS.sm, fontWeight: '700' },
  lvlBar: { height: 6, backgroundColor: COLORS.background, borderRadius: RADIUS.full, overflow: 'hidden', marginBottom: SPACING.xs },
  lvlFill: { height: '100%', borderRadius: RADIUS.full, minWidth: 4 },
  lvlCount: { fontSize: FONTS.xs, color: COLORS.textMuted },
});
