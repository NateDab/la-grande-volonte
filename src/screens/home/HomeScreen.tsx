// ============================================================
// HOME SCREEN — La Grande Volonté
// ============================================================
import React, { useEffect, useState } from 'react';
import {
  View, Text, StyleSheet, ScrollView, TouchableOpacity,
  Dimensions, RefreshControl,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { useAuth } from '../../services/AuthContext';
import { getUserStats } from '../../services/repetition';
import { COLORS, FONTS, SPACING, RADIUS, SHADOWS, MOTIVATION_MESSAGES, getXpLevel, getXpProgress } from '../../constants/design';

const { width } = Dimensions.get('window');

export default function HomeScreen() {
  const { profile } = useAuth();
  const navigation = useNavigation<any>();
  const [stats, setStats] = useState({ total: 0, learning: 0, acquired: 0, superMemory: 0 });
  const [refreshing, setRefreshing] = useState(false);
  const [timeOfDay, setTimeOfDay] = useState('');

  const firstName = profile?.firstName || 'toi';
  const xp = profile?.xp || 0;
  const level = getXpLevel(xp);
  const xpProgress = getXpProgress(xp);
  const streak = profile?.streak || 0;

  useEffect(() => {
    const h = new Date().getHours();
    if (h < 12) setTimeOfDay('Bonjour');
    else if (h < 18) setTimeOfDay('Bon après-midi');
    else setTimeOfDay('Bonsoir');
    loadStats();
  }, []);

  const loadStats = async () => {
    if (!profile?.uid) return;
    const s = await getUserStats(profile.uid);
    setStats(s);
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await loadStats();
    setRefreshing(false);
  };

  const motivationalMessage = MOTIVATION_MESSAGES.encouragement(firstName)[
    Math.floor(Math.random() * 4)
  ];

  return (
    <ScrollView
      style={styles.container}
      showsVerticalScrollIndicator={false}
      refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={COLORS.primary} />}
    >
      {/* Header gradient */}
      <LinearGradient
        colors={[COLORS.primary, COLORS.primaryLight]}
        style={styles.header}
        start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }}
      >
        <View style={styles.headerTop}>
          <View>
            <Text style={styles.greeting}>{timeOfDay},</Text>
            <Text style={styles.name}>{firstName} ! 👋</Text>
          </View>
          <View style={styles.streakBadge}>
            <Text style={styles.streakFire}>🔥</Text>
            <Text style={styles.streakCount}>{streak}</Text>
          </View>
        </View>

        {/* XP Bar */}
        <View style={styles.xpSection}>
          <View style={styles.xpRow}>
            <Text style={styles.xpLabel}>Niveau {level}</Text>
            <Text style={styles.xpValue}>{xp} XP</Text>
          </View>
          <View style={styles.xpBar}>
            <View style={[styles.xpFill, { width: `${xpProgress * 100}%` }]} />
          </View>
          <Text style={styles.xpHint}>{motivationalMessage}</Text>
        </View>
      </LinearGradient>

      <View style={styles.body}>
        {/* Daily session CTA */}
        <TouchableOpacity
          style={styles.sessionCard}
          onPress={() => navigation.navigate('Learn')}
          activeOpacity={0.9}
        >
          <LinearGradient
            colors={[COLORS.primary, COLORS.primaryLight]}
            style={styles.sessionGradient}
            start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }}
          >
            <View style={styles.sessionLeft}>
              <Text style={styles.sessionTitle}>Session du jour</Text>
              <Text style={styles.sessionDesc}>5-10 min · 20 questions</Text>
              <View style={styles.sessionBadge}>
                <Text style={styles.sessionBadgeText}>Commencer →</Text>
              </View>
            </View>
            <Text style={styles.sessionEmoji}>📚</Text>
          </LinearGradient>
        </TouchableOpacity>

        {/* Stats row */}
        <Text style={styles.sectionTitle}>Mes statistiques</Text>
        <View style={styles.statsRow}>
          {[
            { label: 'En apprentissage', value: stats.learning, icon: '📖', color: COLORS.primary },
            { label: 'Acquis', value: stats.acquired, icon: '✅', color: COLORS.success },
            { label: 'Super Mémoire', value: stats.superMemory, icon: '🧠', color: COLORS.accent },
          ].map((s, i) => (
            <View key={i} style={styles.statCard}>
              <Text style={styles.statEmoji}>{s.icon}</Text>
              <Text style={[styles.statValue, { color: s.color }]}>{s.value}</Text>
              <Text style={styles.statLabel}>{s.label}</Text>
            </View>
          ))}
        </View>

        {/* Level progression */}
        <Text style={styles.sectionTitle}>Niveaux</Text>
        {[
          { num: 1, name: 'Fondations', words: 300, color: COLORS.level1, desc: 'Alphabet & bases' },
          { num: 2, name: 'Quotidien', words: 1200, color: COLORS.level2, desc: 'Vie de tous les jours' },
          { num: 3, name: 'Professionnel', words: 1000, color: COLORS.level3, desc: 'Médecine · Droit · Business' },
        ].map((lvl) => (
          <TouchableOpacity
            key={lvl.num}
            style={styles.levelCard}
            onPress={() => navigation.navigate('Learn', {
              screen: 'CategorySelect',
              params: { level: lvl.num },
            })}
            activeOpacity={0.85}
          >
            <View style={[styles.levelBadge, { backgroundColor: lvl.color + '20' }]}>
              <Text style={[styles.levelNum, { color: lvl.color }]}>{lvl.num}</Text>
            </View>
            <View style={styles.levelInfo}>
              <Text style={styles.levelName}>{lvl.name}</Text>
              <Text style={styles.levelDesc}>{lvl.desc}</Text>
            </View>
            <View style={styles.levelMeta}>
              <Text style={styles.levelWords}>{lvl.words} mots</Text>
              <Ionicons name="chevron-forward" size={16} color={COLORS.textMuted} />
            </View>
          </TouchableOpacity>
        ))}

        {/* Quick actions */}
        <Text style={styles.sectionTitle}>Accès rapide</Text>
        <View style={styles.quickRow}>
          {[
            { icon: '🔁', label: 'Révisions', screen: 'Learn' },
            { icon: '🧠', label: 'Super Mémoire', screen: 'Learn' },
            { icon: '📊', label: 'Statistiques', screen: 'Progress' },
            { icon: '👥', label: 'Classement', screen: 'Social' },
          ].map((q, i) => (
            <TouchableOpacity
              key={i}
              style={styles.quickCard}
              onPress={() => navigation.navigate(q.screen)}
              activeOpacity={0.85}
            >
              <Text style={styles.quickEmoji}>{q.icon}</Text>
              <Text style={styles.quickLabel}>{q.label}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <View style={{ height: SPACING['2xl'] }} />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  header: { paddingTop: 56, paddingHorizontal: SPACING['2xl'], paddingBottom: SPACING['3xl'] },
  headerTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: SPACING.lg },
  greeting: { fontSize: FONTS.base, color: 'rgba(255,255,255,0.8)' },
  name: { fontSize: FONTS['2xl'], fontWeight: '700', color: COLORS.white },
  streakBadge: {
    backgroundColor: 'rgba(255,255,255,0.2)', borderRadius: RADIUS.full,
    paddingHorizontal: SPACING.md, paddingVertical: SPACING.xs,
    alignItems: 'center',
  },
  streakFire: { fontSize: 18 },
  streakCount: { fontSize: FONTS.lg, fontWeight: '700', color: COLORS.white },
  xpSection: { gap: SPACING.xs },
  xpRow: { flexDirection: 'row', justifyContent: 'space-between' },
  xpLabel: { fontSize: FONTS.sm, color: 'rgba(255,255,255,0.8)', fontWeight: '600' },
  xpValue: { fontSize: FONTS.sm, color: 'rgba(255,255,255,0.8)' },
  xpBar: { height: 8, backgroundColor: 'rgba(255,255,255,0.3)', borderRadius: RADIUS.full, overflow: 'hidden' },
  xpFill: { height: '100%', backgroundColor: COLORS.white, borderRadius: RADIUS.full },
  xpHint: { fontSize: FONTS.xs, color: 'rgba(255,255,255,0.7)', fontStyle: 'italic' },
  body: { padding: SPACING.base, marginTop: -SPACING.xl },
  sessionCard: { borderRadius: RADIUS['2xl'], overflow: 'hidden', marginBottom: SPACING.lg, ...SHADOWS.lg },
  sessionGradient: { padding: SPACING.xl, flexDirection: 'row', alignItems: 'center' },
  sessionLeft: { flex: 1 },
  sessionTitle: { fontSize: FONTS.xl, fontWeight: '700', color: COLORS.white, marginBottom: SPACING.xs },
  sessionDesc: { fontSize: FONTS.sm, color: 'rgba(255,255,255,0.8)', marginBottom: SPACING.md },
  sessionBadge: {
    alignSelf: 'flex-start', backgroundColor: 'rgba(255,255,255,0.2)',
    borderRadius: RADIUS.full, paddingHorizontal: SPACING.md, paddingVertical: SPACING.xs,
  },
  sessionBadgeText: { color: COLORS.white, fontWeight: '600', fontSize: FONTS.sm },
  sessionEmoji: { fontSize: 48 },
  sectionTitle: { fontSize: FONTS.lg, fontWeight: '700', color: COLORS.text, marginBottom: SPACING.md, marginTop: SPACING.sm },
  statsRow: { flexDirection: 'row', gap: SPACING.sm, marginBottom: SPACING.lg },
  statCard: {
    flex: 1, backgroundColor: COLORS.white, borderRadius: RADIUS.xl,
    padding: SPACING.md, alignItems: 'center', ...SHADOWS.sm,
  },
  statEmoji: { fontSize: 24, marginBottom: SPACING.xs },
  statValue: { fontSize: FONTS['2xl'], fontWeight: '700', marginBottom: SPACING.xs / 2 },
  statLabel: { fontSize: FONTS.xs, color: COLORS.textSecondary, textAlign: 'center' },
  levelCard: {
    backgroundColor: COLORS.white, borderRadius: RADIUS.xl,
    padding: SPACING.base, flexDirection: 'row', alignItems: 'center',
    marginBottom: SPACING.sm, ...SHADOWS.sm,
  },
  levelBadge: {
    width: 48, height: 48, borderRadius: RADIUS.lg,
    alignItems: 'center', justifyContent: 'center', marginRight: SPACING.md,
  },
  levelNum: { fontSize: FONTS.xl, fontWeight: '700' },
  levelInfo: { flex: 1 },
  levelName: { fontSize: FONTS.base, fontWeight: '600', color: COLORS.text },
  levelDesc: { fontSize: FONTS.sm, color: COLORS.textSecondary },
  levelMeta: { alignItems: 'flex-end', gap: SPACING.xs },
  levelWords: { fontSize: FONTS.xs, color: COLORS.textMuted, fontWeight: '500' },
  quickRow: { flexDirection: 'row', flexWrap: 'wrap', gap: SPACING.sm },
  quickCard: {
    width: (width - SPACING.base * 2 - SPACING.sm * 3) / 4,
    backgroundColor: COLORS.white, borderRadius: RADIUS.xl,
    padding: SPACING.sm, alignItems: 'center', ...SHADOWS.sm,
  },
  quickEmoji: { fontSize: 24, marginBottom: SPACING.xs },
  quickLabel: { fontSize: FONTS.xs, color: COLORS.textSecondary, textAlign: 'center' },
});
