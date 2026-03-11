// ============================================================
// RESULT SCREEN — La Grande Volonté
// ============================================================
import React, { useEffect, useRef } from 'react';
import {
  View, Text, StyleSheet, TouchableOpacity, Animated, ScrollView,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation, useRoute } from '@react-navigation/native';
import { useAuth } from '../../services/AuthContext';
import { COLORS, FONTS, SPACING, RADIUS, SHADOWS, MOTIVATION_MESSAGES } from '../../constants/design';

export default function ResultScreen() {
  const navigation = useNavigation<any>();
  const route = useRoute<any>();
  const { profile } = useAuth();
  const { sessionData, wordsLearned } = route.params;

  const scaleAnim = useRef(new Animated.Value(0.5)).current;
  const fadeAnim = useRef(new Animated.Value(0)).current;

  const total = (sessionData.correctAnswers || 0) + (sessionData.wrongAnswers || 0);
  const accuracy = total > 0 ? Math.round((sessionData.correctAnswers / total) * 100) : 0;
  const duration = sessionData.duration || 0;
  const minutes = Math.floor(duration / 60);
  const seconds = duration % 60;

  useEffect(() => {
    Animated.parallel([
      Animated.spring(scaleAnim, { toValue: 1, tension: 80, friction: 8, useNativeDriver: true }),
      Animated.timing(fadeAnim, { toValue: 1, duration: 600, useNativeDriver: true }),
    ]).start();
  }, []);

  const getMessage = () => {
    if (accuracy >= 90) return `Exceptionnel ${profile?.firstName || ''} ! 🏆`;
    if (accuracy >= 70) return `Excellent travail ${profile?.firstName || ''} ! 🌟`;
    if (accuracy >= 50) return `Continue comme ça ${profile?.firstName || ''} ! 💪`;
    return `Tu progresses ${profile?.firstName || ''} ! Persévère ! 🎯`;
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.scroll}>
      <LinearGradient
        colors={accuracy >= 70 ? [COLORS.success, '#16A34A'] : [COLORS.primary, COLORS.primaryLight]}
        style={styles.header}
      >
        <Animated.View style={[styles.trophy, { transform: [{ scale: scaleAnim }] }]}>
          <Text style={styles.trophyEmoji}>
            {accuracy >= 90 ? '🏆' : accuracy >= 70 ? '⭐' : accuracy >= 50 ? '💪' : '📚'}
          </Text>
        </Animated.View>
        <Animated.View style={{ opacity: fadeAnim, alignItems: 'center' }}>
          <Text style={styles.message}>{getMessage()}</Text>
          <Text style={styles.xpEarned}>+{sessionData.xpEarned || 0} XP gagnés</Text>
        </Animated.View>
      </LinearGradient>

      <Animated.View style={[styles.body, { opacity: fadeAnim }]}>
        {/* Stats */}
        <View style={styles.statsRow}>
          <View style={styles.statCard}>
            <Text style={styles.statEmoji}>✅</Text>
            <Text style={styles.statValue}>{sessionData.correctAnswers || 0}</Text>
            <Text style={styles.statLabel}>Correctes</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statEmoji}>❌</Text>
            <Text style={styles.statValue}>{sessionData.wrongAnswers || 0}</Text>
            <Text style={styles.statLabel}>Erreurs</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statEmoji}>🎯</Text>
            <Text style={[styles.statValue, { color: accuracy >= 70 ? COLORS.success : COLORS.warning }]}>
              {accuracy}%
            </Text>
            <Text style={styles.statLabel}>Précision</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statEmoji}>⏱️</Text>
            <Text style={styles.statValue}>{minutes}:{seconds.toString().padStart(2, '0')}</Text>
            <Text style={styles.statLabel}>Durée</Text>
          </View>
        </View>

        {/* Accuracy circle */}
        <View style={styles.accuracyCard}>
          <View style={styles.accuracyCircle}>
            <Text style={styles.accuracyNumber}>{accuracy}%</Text>
            <Text style={styles.accuracyLabel}>de réussite</Text>
          </View>
          <View style={styles.accuracyInfo}>
            <Text style={styles.accuracyTitle}>Performance</Text>
            <Text style={styles.accuracyDesc}>
              {accuracy >= 90 ? 'Parfait ! Tu maîtrises très bien ces mots.' :
               accuracy >= 70 ? 'Très bien ! Continue ainsi.' :
               accuracy >= 50 ? 'Bon travail ! Encore un peu de pratique.' :
               'Les mots difficiles seront révisés demain.'}
            </Text>
          </View>
        </View>

        {/* CTA buttons */}
        <TouchableOpacity
          style={styles.primaryBtn}
          onPress={() => navigation.navigate('Session', route.params)}
          activeOpacity={0.85}
        >
          <LinearGradient
            colors={[COLORS.primary, COLORS.primaryLight]}
            style={styles.btnGradient}
            start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }}
          >
            <Ionicons name="refresh" size={20} color={COLORS.white} />
            <Text style={styles.btnText}>Nouvelle session</Text>
          </LinearGradient>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.secondaryBtn}
          onPress={() => navigation.navigate('LevelSelect')}
          activeOpacity={0.85}
        >
          <Text style={styles.secondaryBtnText}>Retour aux niveaux</Text>
        </TouchableOpacity>
      </Animated.View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  scroll: { flexGrow: 1 },
  header: {
    paddingTop: 80, paddingBottom: 60, alignItems: 'center', gap: SPACING.lg,
  },
  trophy: {
    width: 100, height: 100, borderRadius: 50,
    backgroundColor: 'rgba(255,255,255,0.2)',
    alignItems: 'center', justifyContent: 'center',
  },
  trophyEmoji: { fontSize: 52 },
  message: { fontSize: FONTS.xl, fontWeight: '700', color: COLORS.white, textAlign: 'center' },
  xpEarned: {
    fontSize: FONTS.base, color: 'rgba(255,255,255,0.9)', fontWeight: '600',
    backgroundColor: 'rgba(255,255,255,0.2)', paddingHorizontal: SPACING.base,
    paddingVertical: SPACING.xs, borderRadius: RADIUS.full,
  },
  body: { margin: SPACING.base, marginTop: -SPACING.xl },
  statsRow: {
    flexDirection: 'row', gap: SPACING.sm, marginBottom: SPACING.md,
  },
  statCard: {
    flex: 1, backgroundColor: COLORS.white, borderRadius: RADIUS.xl,
    padding: SPACING.sm, alignItems: 'center', ...SHADOWS.sm,
  },
  statEmoji: { fontSize: 22, marginBottom: SPACING.xs },
  statValue: { fontSize: FONTS.xl, fontWeight: '700', color: COLORS.text },
  statLabel: { fontSize: FONTS.xs, color: COLORS.textSecondary, textAlign: 'center' },
  accuracyCard: {
    backgroundColor: COLORS.white, borderRadius: RADIUS['2xl'],
    padding: SPACING.xl, flexDirection: 'row', alignItems: 'center',
    gap: SPACING.lg, marginBottom: SPACING.lg, ...SHADOWS.sm,
  },
  accuracyCircle: {
    width: 80, height: 80, borderRadius: 40,
    backgroundColor: COLORS.primaryLighter,
    alignItems: 'center', justifyContent: 'center',
  },
  accuracyNumber: { fontSize: FONTS.xl, fontWeight: '700', color: COLORS.primary },
  accuracyLabel: { fontSize: FONTS.xs, color: COLORS.textSecondary },
  accuracyInfo: { flex: 1 },
  accuracyTitle: { fontSize: FONTS.lg, fontWeight: '700', color: COLORS.text, marginBottom: SPACING.xs },
  accuracyDesc: { fontSize: FONTS.sm, color: COLORS.textSecondary, lineHeight: 20 },
  primaryBtn: { borderRadius: RADIUS.xl, overflow: 'hidden', marginBottom: SPACING.sm, ...SHADOWS.md },
  btnGradient: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: SPACING.sm, paddingVertical: SPACING.base },
  btnText: { fontSize: FONTS.lg, fontWeight: '700', color: COLORS.white },
  secondaryBtn: {
    backgroundColor: COLORS.white, borderRadius: RADIUS.xl,
    padding: SPACING.base, alignItems: 'center', borderWidth: 1.5, borderColor: COLORS.border,
  },
  secondaryBtnText: { fontSize: FONTS.base, fontWeight: '600', color: COLORS.textSecondary },
});
