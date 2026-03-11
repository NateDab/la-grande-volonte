// ============================================================
// LEVEL SELECT SCREEN — La Grande Volonté
// ============================================================
import React from 'react';
import {
  View, Text, StyleSheet, TouchableOpacity, ScrollView, SafeAreaView,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { COLORS, FONTS, SPACING, RADIUS, SHADOWS } from '../../constants/design';

const LEVELS = [
  {
    num: 1, name: 'Fondations', nameHe: 'יסודות',
    words: 300, color: COLORS.level1, emoji: '🌱',
    description: 'Alphabet hébreu, consonnes, voyelles et mots de base',
    topics: ['Alphabet', 'Consonnes', 'Voyelles', 'Lecture', 'Mots basiques'],
  },
  {
    num: 2, name: 'Hébreu du quotidien', nameHe: 'עברית יומיומית',
    words: 1200, color: COLORS.level2, emoji: '🏙️',
    description: 'Communiquer dans la vie de tous les jours en Israël',
    topics: ['Maison', 'Nourriture', 'Transport', 'Travail', 'Émotions', 'Directions', 'Achats'],
  },
  {
    num: 3, name: 'Hébreu professionnel', nameHe: 'עברית מקצועית',
    words: 1000, color: COLORS.level3, emoji: '💼',
    description: 'Vocabulaire spécialisé dans 3 domaines professionnels',
    topics: ['Médecine 🏥', 'Droit ⚖️', 'Comptabilité 📊'],
  },
];

export default function LevelSelectScreen() {
  const navigation = useNavigation<any>();

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>Choisir un niveau</Text>
        <Text style={styles.subtitle}>Commence par les fondations</Text>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>
        {LEVELS.map((lvl) => (
          <TouchableOpacity
            key={lvl.num}
            style={styles.card}
            onPress={() => navigation.navigate('CategorySelect', { level: lvl.num })}
            activeOpacity={0.85}
          >
            <LinearGradient
              colors={[lvl.color + '15', lvl.color + '05']}
              style={styles.cardGradient}
            >
              <View style={styles.cardHeader}>
                <View style={[styles.levelBadge, { backgroundColor: lvl.color }]}>
                  <Text style={styles.levelNum}>N{lvl.num}</Text>
                </View>
                <View style={styles.cardTitles}>
                  <Text style={styles.cardName}>{lvl.name}</Text>
                  <Text style={[styles.cardNameHe, { color: lvl.color }]}>{lvl.nameHe}</Text>
                </View>
                <Text style={styles.cardEmoji}>{lvl.emoji}</Text>
              </View>

              <Text style={styles.cardDesc}>{lvl.description}</Text>

              <View style={styles.topicsRow}>
                {lvl.topics.slice(0, 4).map((t, i) => (
                  <View key={i} style={[styles.topicTag, { backgroundColor: lvl.color + '20' }]}>
                    <Text style={[styles.topicText, { color: lvl.color }]}>{t}</Text>
                  </View>
                ))}
                {lvl.topics.length > 4 && (
                  <View style={[styles.topicTag, { backgroundColor: lvl.color + '20' }]}>
                    <Text style={[styles.topicText, { color: lvl.color }]}>+{lvl.topics.length - 4}</Text>
                  </View>
                )}
              </View>

              <View style={styles.cardFooter}>
                <Text style={styles.wordsCount}>{lvl.words} mots</Text>
                <View style={[styles.startBtn, { backgroundColor: lvl.color }]}>
                  <Text style={styles.startBtnText}>Commencer</Text>
                  <Ionicons name="arrow-forward" size={14} color={COLORS.white} />
                </View>
              </View>
            </LinearGradient>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  header: {
    paddingHorizontal: SPACING['2xl'], paddingTop: SPACING.xl,
    paddingBottom: SPACING.lg,
  },
  title: { fontSize: FONTS['2xl'], fontWeight: '700', color: COLORS.text },
  subtitle: { fontSize: FONTS.base, color: COLORS.textSecondary, marginTop: SPACING.xs },
  scroll: { padding: SPACING.base, gap: SPACING.md, paddingBottom: SPACING['3xl'] },
  card: { borderRadius: RADIUS['2xl'], overflow: 'hidden', ...SHADOWS.md },
  cardGradient: { padding: SPACING.xl, borderRadius: RADIUS['2xl'], borderWidth: 1, borderColor: COLORS.border },
  cardHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: SPACING.md },
  levelBadge: {
    width: 44, height: 44, borderRadius: RADIUS.lg,
    alignItems: 'center', justifyContent: 'center', marginRight: SPACING.md,
  },
  levelNum: { color: COLORS.white, fontWeight: '700', fontSize: FONTS.sm },
  cardTitles: { flex: 1 },
  cardName: { fontSize: FONTS.lg, fontWeight: '700', color: COLORS.text },
  cardNameHe: { fontSize: FONTS.md, fontWeight: '600' },
  cardEmoji: { fontSize: 36 },
  cardDesc: { fontSize: FONTS.sm, color: COLORS.textSecondary, marginBottom: SPACING.md, lineHeight: 20 },
  topicsRow: { flexDirection: 'row', flexWrap: 'wrap', gap: SPACING.xs, marginBottom: SPACING.md },
  topicTag: { paddingHorizontal: SPACING.sm, paddingVertical: SPACING.xs / 2, borderRadius: RADIUS.full },
  topicText: { fontSize: FONTS.xs, fontWeight: '600' },
  cardFooter: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  wordsCount: { fontSize: FONTS.sm, color: COLORS.textMuted, fontWeight: '500' },
  startBtn: {
    flexDirection: 'row', alignItems: 'center', gap: SPACING.xs,
    paddingHorizontal: SPACING.md, paddingVertical: SPACING.sm, borderRadius: RADIUS.full,
  },
  startBtnText: { color: COLORS.white, fontWeight: '600', fontSize: FONTS.sm },
});
