// ============================================================
// ONBOARDING SCREEN — La Grande Volonté
// ============================================================
import React, { useState, useRef } from 'react';
import {
  View, Text, StyleSheet, TextInput, TouchableOpacity,
  KeyboardAvoidingView, Platform, Animated, ScrollView,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useAuth } from '../../services/AuthContext';
import { COLORS, FONTS, SPACING, RADIUS, SHADOWS } from '../../constants/design';

export default function OnboardingScreen() {
  const { completeOnboarding } = useAuth();
  const [firstName, setFirstName] = useState('');
  const [pseudo, setPseudo] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const scaleAnim = useRef(new Animated.Value(0.9)).current;
  const opacityAnim = useRef(new Animated.Value(0)).current;

  React.useEffect(() => {
    Animated.parallel([
      Animated.spring(scaleAnim, { toValue: 1, useNativeDriver: true }),
      Animated.timing(opacityAnim, { toValue: 1, duration: 500, useNativeDriver: true }),
    ]).start();
  }, []);

  const handleContinue = async () => {
    if (!firstName.trim()) return setError('Entre ton prénom');
    if (!pseudo.trim()) return setError('Choisis un pseudo');
    if (pseudo.length < 3) return setError('Le pseudo doit faire au moins 3 caractères');
    setError('');
    setLoading(true);
    try {
      await completeOnboarding(firstName.trim(), pseudo.trim());
    } catch (e) {
      setError('Une erreur est survenue');
    }
    setLoading(false);
  };

  return (
    <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView contentContainerStyle={styles.container} bounces={false}>
        <LinearGradient
          colors={[COLORS.primary, COLORS.primaryLight]}
          style={styles.header}
        >
          <Text style={styles.emoji}>✡️</Text>
          <Text style={styles.headerTitle}>Bienvenue !</Text>
          <Text style={styles.headerSubtitle}>Parlons-nous d'abord un peu de toi</Text>
        </LinearGradient>

        <Animated.View style={[styles.card, { opacity: opacityAnim, transform: [{ scale: scaleAnim }] }]}>
          <Text style={styles.sectionTitle}>Comment tu t'appelles ?</Text>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Ton prénom</Text>
            <TextInput
              style={styles.input}
              placeholder="David, Sarah, Michel..."
              placeholderTextColor={COLORS.textMuted}
              value={firstName}
              onChangeText={setFirstName}
              autoCapitalize="words"
              returnKeyType="next"
            />
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Ton pseudo</Text>
            <TextInput
              style={styles.input}
              placeholder="HebrewLearner42"
              placeholderTextColor={COLORS.textMuted}
              value={pseudo}
              onChangeText={setPseudo}
              autoCapitalize="none"
              returnKeyType="done"
              onSubmitEditing={handleContinue}
            />
            <Text style={styles.hint}>Visible par tes amis dans les classements</Text>
          </View>

          {error ? <Text style={styles.error}>{error}</Text> : null}

          {/* Preview */}
          {firstName ? (
            <View style={styles.preview}>
              <Text style={styles.previewText}>
                Prêt à apprendre l'hébreu, <Text style={styles.previewName}>{firstName}</Text> ? 🎯
              </Text>
            </View>
          ) : null}

          <TouchableOpacity
            style={[styles.btn, (!firstName || !pseudo) && styles.btnDisabled]}
            onPress={handleContinue}
            disabled={loading || !firstName || !pseudo}
            activeOpacity={0.85}
          >
            <LinearGradient
              colors={[COLORS.primary, COLORS.primaryLight]}
              style={styles.btnGradient}
              start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }}
            >
              <Text style={styles.btnText}>
                {loading ? 'Chargement...' : "C'est parti ! 🚀"}
              </Text>
            </LinearGradient>
          </TouchableOpacity>

          <Text style={styles.footer}>
            Tu pourras modifier ces informations dans ton profil
          </Text>
        </Animated.View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flexGrow: 1, backgroundColor: COLORS.background },
  header: {
    paddingTop: 80, paddingBottom: 60,
    alignItems: 'center', gap: SPACING.sm,
  },
  emoji: { fontSize: 48, marginBottom: SPACING.sm },
  headerTitle: { fontSize: FONTS['3xl'], fontWeight: '700', color: COLORS.white },
  headerSubtitle: { fontSize: FONTS.base, color: 'rgba(255,255,255,0.8)' },
  card: {
    margin: SPACING.lg, marginTop: -SPACING['2xl'],
    backgroundColor: COLORS.white, borderRadius: RADIUS['2xl'],
    padding: SPACING['2xl'], ...SHADOWS.lg,
  },
  sectionTitle: {
    fontSize: FONTS.xl, fontWeight: '700', color: COLORS.text,
    marginBottom: SPACING.xl, textAlign: 'center',
  },
  inputGroup: { marginBottom: SPACING.lg },
  label: { fontSize: FONTS.sm, fontWeight: '600', color: COLORS.textSecondary, marginBottom: SPACING.xs },
  input: {
    backgroundColor: COLORS.background, borderRadius: RADIUS.lg,
    paddingHorizontal: SPACING.base, paddingVertical: SPACING.md,
    fontSize: FONTS.md, color: COLORS.text, borderWidth: 1.5, borderColor: COLORS.border,
  },
  hint: { fontSize: FONTS.xs, color: COLORS.textMuted, marginTop: SPACING.xs },
  error: { color: COLORS.error, fontSize: FONTS.sm, textAlign: 'center', marginBottom: SPACING.sm },
  preview: {
    backgroundColor: COLORS.primaryLighter, borderRadius: RADIUS.lg,
    padding: SPACING.md, marginBottom: SPACING.lg,
  },
  previewText: { fontSize: FONTS.base, color: COLORS.text, textAlign: 'center' },
  previewName: { fontWeight: '700', color: COLORS.primary },
  btn: { borderRadius: RADIUS.xl, overflow: 'hidden', marginBottom: SPACING.md },
  btnDisabled: { opacity: 0.5 },
  btnGradient: { paddingVertical: SPACING.base, alignItems: 'center' },
  btnText: { fontSize: FONTS.lg, fontWeight: '700', color: COLORS.white },
  footer: { fontSize: FONTS.xs, color: COLORS.textMuted, textAlign: 'center' },
});
