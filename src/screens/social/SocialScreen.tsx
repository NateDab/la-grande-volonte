// ============================================================
// SOCIAL SCREEN — La Grande Volonté
// ============================================================
import React, { useState } from 'react';
import {
  View, Text, StyleSheet, ScrollView, TouchableOpacity,
  SafeAreaView, Share,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useAuth } from '../../services/AuthContext';
import { COLORS, FONTS, SPACING, RADIUS, SHADOWS } from '../../constants/design';

const MOCK_LEADERBOARD = [
  { rank: 1, name: 'Sarah K.', pseudo: 'SarahHebrew', weeklyXp: 1240, streak: 22, emoji: '🥇' },
  { rank: 2, name: 'David M.', pseudo: 'DavidLearn', weeklyXp: 980, streak: 15, emoji: '🥈' },
  { rank: 3, name: 'Myriam B.', pseudo: 'MyriamB', weeklyXp: 760, streak: 8, emoji: '🥉' },
  { rank: 4, name: 'Toi', pseudo: 'Toi', weeklyXp: 120, streak: 3, emoji: '🎯', isYou: true },
];

export default function SocialScreen() {
  const { profile } = useAuth();
  const [tab, setTab] = useState<'leaderboard' | 'friends' | 'havrouta'>('leaderboard');

  const handleInvite = async () => {
    await Share.share({
      message: `🎯 Rejoins-moi sur La Grande Volonté pour apprendre l'hébreu ! Mon code : ${profile?.inviteCode || 'LGVXXX'} — Télécharge l'app ici : https://lagrandevolonte.app`,
      title: 'Apprends l\'hébreu avec moi !',
    });
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <LinearGradient colors={[COLORS.primary, COLORS.primaryLight]} style={styles.header}>
          <Text style={styles.headerTitle}>Communauté</Text>
          <Text style={styles.headerSub}>קְהִילָּה</Text>

          {/* Invite card */}
          <TouchableOpacity style={styles.inviteCard} onPress={handleInvite} activeOpacity={0.85}>
            <View style={styles.inviteLeft}>
              <Text style={styles.inviteTitle}>Invite un ami !</Text>
              <Text style={styles.inviteDesc}>+50 XP pour toi et ton ami 🎁</Text>
              <View style={styles.codeChip}>
                <Text style={styles.codeText}>Code : {profile?.inviteCode || 'LGVXXX'}</Text>
              </View>
            </View>
            <Text style={styles.inviteEmoji}>🤝</Text>
          </TouchableOpacity>
        </LinearGradient>

        {/* Tabs */}
        <View style={styles.tabs}>
          {[
            { key: 'leaderboard', label: 'Classement', icon: 'trophy' },
            { key: 'friends', label: 'Amis', icon: 'people' },
            { key: 'havrouta', label: 'Havrouta', icon: 'people-circle' },
          ].map(t => (
            <TouchableOpacity
              key={t.key}
              style={[styles.tab, tab === t.key && styles.tabActive]}
              onPress={() => setTab(t.key as any)}
            >
              <Ionicons name={t.icon as any} size={16} color={tab === t.key ? COLORS.primary : COLORS.textMuted} />
              <Text style={[styles.tabText, tab === t.key && styles.tabTextActive]}>{t.label}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <View style={styles.body}>
          {tab === 'leaderboard' && (
            <View>
              <Text style={styles.sectionTitle}>Classement hebdomadaire</Text>
              {MOCK_LEADERBOARD.map(user => (
                <View key={user.rank} style={[styles.rankCard, (user as any).isYou && styles.rankCardYou]}>
                  <Text style={styles.rankEmoji}>{user.emoji}</Text>
                  <View style={styles.rankInfo}>
                    <Text style={[styles.rankName, (user as any).isYou && { color: COLORS.primary }]}>
                      {(user as any).isYou ? profile?.firstName || 'Toi' : user.name}
                    </Text>
                    <Text style={styles.rankPseudo}>@{(user as any).isYou ? profile?.pseudo || 'toi' : user.pseudo}</Text>
                  </View>
                  <View style={styles.rankStats}>
                    <Text style={styles.rankXp}>{user.weeklyXp} XP</Text>
                    <Text style={styles.rankStreak}>🔥 {user.streak}</Text>
                  </View>
                </View>
              ))}
            </View>
          )}

          {tab === 'friends' && (
            <View style={styles.emptyState}>
              <Text style={styles.emptyEmoji}>👥</Text>
              <Text style={styles.emptyTitle}>Invite tes amis !</Text>
              <Text style={styles.emptyDesc}>
                Partage ton code d'invitation et apprenez l'hébreu ensemble.
              </Text>
              <TouchableOpacity style={styles.inviteBtn} onPress={handleInvite}>
                <LinearGradient
                  colors={[COLORS.primary, COLORS.primaryLight]}
                  style={styles.inviteBtnGradient}
                  start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }}
                >
                  <Ionicons name="share-social" size={18} color={COLORS.white} />
                  <Text style={styles.inviteBtnText}>Inviter via WhatsApp / SMS</Text>
                </LinearGradient>
              </TouchableOpacity>
            </View>
          )}

          {tab === 'havrouta' && (
            <View style={styles.emptyState}>
              <Text style={styles.emptyEmoji}>🤝</Text>
              <Text style={styles.emptyTitle}>Havrouta numérique</Text>
              <Text style={styles.emptyDesc}>
                La Havrouta est une méthode d'étude à deux personnes. Défie un ami et progressez ensemble !
              </Text>
              <View style={styles.havroutaFeatures}>
                {['Défis quiz', 'Progression partagée', 'Sessions synchronisées'].map((f, i) => (
                  <View key={i} style={styles.featureRow}>
                    <Ionicons name="checkmark-circle" size={20} color={COLORS.success} />
                    <Text style={styles.featureText}>{f}</Text>
                  </View>
                ))}
              </View>
              <TouchableOpacity style={styles.inviteBtn} onPress={handleInvite}>
                <LinearGradient
                  colors={[COLORS.accent, '#FF8C5A']}
                  style={styles.inviteBtnGradient}
                  start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }}
                >
                  <Text style={styles.inviteBtnText}>Trouver un partenaire Havrouta</Text>
                </LinearGradient>
              </TouchableOpacity>
            </View>
          )}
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
  inviteCard: {
    backgroundColor: 'rgba(255,255,255,0.15)', borderRadius: RADIUS.xl,
    padding: SPACING.lg, flexDirection: 'row', alignItems: 'center',
  },
  inviteLeft: { flex: 1 },
  inviteTitle: { fontSize: FONTS.lg, fontWeight: '700', color: COLORS.white, marginBottom: SPACING.xs },
  inviteDesc: { fontSize: FONTS.sm, color: 'rgba(255,255,255,0.8)', marginBottom: SPACING.sm },
  codeChip: {
    alignSelf: 'flex-start', backgroundColor: 'rgba(255,255,255,0.25)',
    paddingHorizontal: SPACING.sm, paddingVertical: SPACING.xs, borderRadius: RADIUS.full,
  },
  codeText: { color: COLORS.white, fontWeight: '700', fontSize: FONTS.sm },
  inviteEmoji: { fontSize: 40 },
  tabs: {
    flexDirection: 'row', backgroundColor: COLORS.white,
    marginHorizontal: SPACING.base, marginTop: -SPACING.lg,
    borderRadius: RADIUS.xl, padding: SPACING.xs,
    ...SHADOWS.sm,
  },
  tab: {
    flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center',
    paddingVertical: SPACING.sm, gap: SPACING.xs, borderRadius: RADIUS.lg,
  },
  tabActive: { backgroundColor: COLORS.primaryLighter },
  tabText: { fontSize: FONTS.sm, color: COLORS.textMuted, fontWeight: '500' },
  tabTextActive: { color: COLORS.primary, fontWeight: '700' },
  body: { padding: SPACING.base, paddingBottom: SPACING['3xl'] },
  sectionTitle: { fontSize: FONTS.lg, fontWeight: '700', color: COLORS.text, marginBottom: SPACING.md },
  rankCard: {
    backgroundColor: COLORS.white, borderRadius: RADIUS.xl,
    padding: SPACING.base, flexDirection: 'row', alignItems: 'center',
    marginBottom: SPACING.sm, ...SHADOWS.sm,
  },
  rankCardYou: { borderWidth: 2, borderColor: COLORS.primary },
  rankEmoji: { fontSize: 28, marginRight: SPACING.sm },
  rankInfo: { flex: 1 },
  rankName: { fontSize: FONTS.base, fontWeight: '700', color: COLORS.text },
  rankPseudo: { fontSize: FONTS.sm, color: COLORS.textMuted },
  rankStats: { alignItems: 'flex-end' },
  rankXp: { fontSize: FONTS.base, fontWeight: '700', color: COLORS.primary },
  rankStreak: { fontSize: FONTS.sm, color: COLORS.textSecondary },
  emptyState: { alignItems: 'center', padding: SPACING['2xl'] },
  emptyEmoji: { fontSize: 64, marginBottom: SPACING.lg },
  emptyTitle: { fontSize: FONTS.xl, fontWeight: '700', color: COLORS.text, marginBottom: SPACING.sm },
  emptyDesc: { fontSize: FONTS.base, color: COLORS.textSecondary, textAlign: 'center', lineHeight: 22, marginBottom: SPACING.xl },
  inviteBtn: { borderRadius: RADIUS.xl, overflow: 'hidden', width: '100%' },
  inviteBtnGradient: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: SPACING.sm, paddingVertical: SPACING.base },
  inviteBtnText: { fontSize: FONTS.base, fontWeight: '700', color: COLORS.white },
  havroutaFeatures: { width: '100%', gap: SPACING.sm, marginBottom: SPACING.xl },
  featureRow: { flexDirection: 'row', alignItems: 'center', gap: SPACING.sm },
  featureText: { fontSize: FONTS.base, color: COLORS.text },
});
