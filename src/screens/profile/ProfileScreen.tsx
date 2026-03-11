// ============================================================
// PROFILE SCREEN — La Grande Volonté
// ============================================================
import React, { useState } from 'react';
import {
  View, Text, StyleSheet, ScrollView, TouchableOpacity,
  SafeAreaView, Switch, Alert,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useAuth } from '../../services/AuthContext';
import { COLORS, FONTS, SPACING, RADIUS, SHADOWS, getXpLevel } from '../../constants/design';

export default function ProfileScreen() {
  const { profile, signOut, updateProfile } = useAuth();
  const [darkMode, setDarkMode] = useState(profile?.settings?.darkMode || false);
  const [notifications, setNotifications] = useState(profile?.settings?.notificationsEnabled ?? true);

  const level = getXpLevel(profile?.xp || 0);

  const handleSignOut = () => {
    Alert.alert('Déconnexion', 'Es-tu sûr de vouloir te déconnecter ?', [
      { text: 'Annuler', style: 'cancel' },
      { text: 'Déconnexion', style: 'destructive', onPress: signOut },
    ]);
  };

  const toggleDarkMode = async (val: boolean) => {
    setDarkMode(val);
    await updateProfile({ settings: { ...profile?.settings!, darkMode: val } });
  };

  const toggleNotifications = async (val: boolean) => {
    setNotifications(val);
    await updateProfile({ settings: { ...profile?.settings!, notificationsEnabled: val } });
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <LinearGradient colors={[COLORS.primary, COLORS.primaryLight]} style={styles.header}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>
              {(profile?.firstName?.[0] || '?').toUpperCase()}
            </Text>
          </View>
          <Text style={styles.name}>{profile?.firstName}</Text>
          <Text style={styles.pseudo}>@{profile?.pseudo}</Text>
          <View style={styles.levelBadge}>
            <Text style={styles.levelText}>Niveau {level} · {profile?.xp || 0} XP</Text>
          </View>
        </LinearGradient>

        <View style={styles.body}>
          {/* Stats row */}
          <View style={styles.statsRow}>
            {[
              { label: 'Streak', value: `${profile?.streak || 0}🔥`, color: COLORS.accent },
              { label: 'Niveau', value: `${level}`, color: COLORS.primary },
              { label: 'Jours', value: `${profile?.totalStudyTime || 0}min`, color: COLORS.success },
            ].map((s, i) => (
              <View key={i} style={styles.statCard}>
                <Text style={[styles.statValue, { color: s.color }]}>{s.value}</Text>
                <Text style={styles.statLabel}>{s.label}</Text>
              </View>
            ))}
          </View>

          {/* Settings */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Préférences</Text>
            <View style={styles.settingCard}>
              <View style={styles.settingRow}>
                <View style={styles.settingLeft}>
                  <Ionicons name="moon" size={20} color={COLORS.primary} />
                  <Text style={styles.settingText}>Mode sombre</Text>
                </View>
                <Switch
                  value={darkMode}
                  onValueChange={toggleDarkMode}
                  trackColor={{ false: COLORS.border, true: COLORS.primaryLight }}
                  thumbColor={darkMode ? COLORS.primary : COLORS.white}
                />
              </View>
              <View style={styles.divider} />
              <View style={styles.settingRow}>
                <View style={styles.settingLeft}>
                  <Ionicons name="notifications" size={20} color={COLORS.primary} />
                  <Text style={styles.settingText}>Notifications</Text>
                </View>
                <Switch
                  value={notifications}
                  onValueChange={toggleNotifications}
                  trackColor={{ false: COLORS.border, true: COLORS.primaryLight }}
                  thumbColor={notifications ? COLORS.primary : COLORS.white}
                />
              </View>
            </View>
          </View>

          {/* Account */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Compte</Text>
            <View style={styles.settingCard}>
              {[
                { icon: 'person', label: 'Modifier le profil' },
                { icon: 'search', label: 'Rechercher un mot' },
                { icon: 'time', label: 'Historique d\'apprentissage' },
                { icon: 'help-circle', label: 'Aide & Support' },
              ].map((item, i) => (
                <View key={i}>
                  <TouchableOpacity style={styles.settingRow}>
                    <View style={styles.settingLeft}>
                      <Ionicons name={item.icon as any} size={20} color={COLORS.primary} />
                      <Text style={styles.settingText}>{item.label}</Text>
                    </View>
                    <Ionicons name="chevron-forward" size={16} color={COLORS.textMuted} />
                  </TouchableOpacity>
                  {i < 3 && <View style={styles.divider} />}
                </View>
              ))}
            </View>
          </View>

          {/* Sign out */}
          <TouchableOpacity style={styles.signOutBtn} onPress={handleSignOut}>
            <Ionicons name="log-out" size={20} color={COLORS.error} />
            <Text style={styles.signOutText}>Se déconnecter</Text>
          </TouchableOpacity>

          <Text style={styles.version}>La Grande Volonté v1.0.0</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  header: { paddingTop: SPACING.xl, paddingBottom: SPACING['3xl'], alignItems: 'center', gap: SPACING.sm },
  avatar: {
    width: 80, height: 80, borderRadius: 40,
    backgroundColor: 'rgba(255,255,255,0.25)',
    alignItems: 'center', justifyContent: 'center',
    borderWidth: 3, borderColor: 'rgba(255,255,255,0.5)',
  },
  avatarText: { fontSize: FONTS['2xl'], fontWeight: '700', color: COLORS.white },
  name: { fontSize: FONTS.xl, fontWeight: '700', color: COLORS.white },
  pseudo: { fontSize: FONTS.base, color: 'rgba(255,255,255,0.7)' },
  levelBadge: {
    backgroundColor: 'rgba(255,255,255,0.2)', borderRadius: RADIUS.full,
    paddingHorizontal: SPACING.md, paddingVertical: SPACING.xs,
  },
  levelText: { color: COLORS.white, fontWeight: '600', fontSize: FONTS.sm },
  body: { padding: SPACING.base, marginTop: -SPACING.xl, paddingBottom: SPACING['3xl'] },
  statsRow: { flexDirection: 'row', gap: SPACING.sm, marginBottom: SPACING.lg },
  statCard: {
    flex: 1, backgroundColor: COLORS.white, borderRadius: RADIUS.xl,
    padding: SPACING.md, alignItems: 'center', ...SHADOWS.sm,
  },
  statValue: { fontSize: FONTS.xl, fontWeight: '700', marginBottom: SPACING.xs },
  statLabel: { fontSize: FONTS.xs, color: COLORS.textSecondary },
  section: { marginBottom: SPACING.lg },
  sectionTitle: { fontSize: FONTS.base, fontWeight: '700', color: COLORS.text, marginBottom: SPACING.sm },
  settingCard: { backgroundColor: COLORS.white, borderRadius: RADIUS.xl, ...SHADOWS.sm, overflow: 'hidden' },
  settingRow: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    padding: SPACING.base,
  },
  settingLeft: { flexDirection: 'row', alignItems: 'center', gap: SPACING.sm },
  settingText: { fontSize: FONTS.base, color: COLORS.text },
  divider: { height: 1, backgroundColor: COLORS.border, marginHorizontal: SPACING.base },
  signOutBtn: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'center',
    gap: SPACING.sm, backgroundColor: COLORS.errorLight,
    borderRadius: RADIUS.xl, padding: SPACING.base, marginBottom: SPACING.sm,
  },
  signOutText: { fontSize: FONTS.base, fontWeight: '600', color: COLORS.error },
  version: { textAlign: 'center', fontSize: FONTS.xs, color: COLORS.textMuted },
});
