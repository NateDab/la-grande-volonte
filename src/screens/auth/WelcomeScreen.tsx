// ============================================================
// WELCOME SCREEN — La Grande Volonté
// ============================================================
import React, { useRef } from 'react';
import {
  View, Text, StyleSheet, TouchableOpacity,
  Dimensions, Animated, Image, StatusBar,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useAuth } from '../../services/AuthContext';
import { COLORS, FONTS, SPACING, RADIUS, SHADOWS } from '../../constants/design';

const { width, height } = Dimensions.get('window');

export default function WelcomeScreen() {
  const { signInWithGoogle, signInWithFacebook } = useAuth();
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(40)).current;

  React.useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, { toValue: 1, duration: 800, useNativeDriver: true }),
      Animated.timing(slideAnim, { toValue: 0, duration: 800, useNativeDriver: true }),
    ]).start();
  }, []);

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />
      <LinearGradient
        colors={[COLORS.primary, COLORS.primaryLight, '#5B9BD5']}
        style={styles.gradient}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      />

      {/* Decorative circles */}
      <View style={styles.circle1} />
      <View style={styles.circle2} />

      <Animated.View style={[styles.content, { opacity: fadeAnim, transform: [{ translateY: slideAnim }] }]}>
        
        {/* Logo / Title */}
        <View style={styles.logoSection}>
          <View style={styles.starOfDavid}>
            <Text style={styles.starText}>✡</Text>
          </View>
          <Text style={styles.title}>הרצון הגדול</Text>
          <Text style={styles.titleFr}>La Grande Volonté</Text>
          <Text style={styles.subtitle}>Oulpan interactif</Text>
        </View>

        {/* Value props */}
        <View style={styles.features}>
          {[
            { icon: 'brain', label: 'Mémorisation scientifique' },
            { icon: 'trophy', label: 'Gamification & motivation' },
            { icon: 'people', label: 'Apprentissage social' },
          ].map((f, i) => (
            <View key={i} style={styles.feature}>
              <View style={styles.featureIcon}>
                <Ionicons name={f.icon as any} size={18} color={COLORS.primary} />
              </View>
              <Text style={styles.featureLabel}>{f.label}</Text>
            </View>
          ))}
        </View>

        {/* Auth buttons */}
        <View style={styles.authSection}>
          <TouchableOpacity style={styles.googleBtn} onPress={signInWithGoogle} activeOpacity={0.85}>
            <View style={styles.btnIcon}>
              <Text style={styles.gLetter}>G</Text>
            </View>
            <Text style={styles.googleBtnText}>Continuer avec Google</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.facebookBtn} onPress={signInWithFacebook} activeOpacity={0.85}>
            <Ionicons name="logo-facebook" size={22} color={COLORS.white} style={styles.fbIcon} />
            <Text style={styles.facebookBtnText}>Continuer avec Facebook</Text>
          </TouchableOpacity>
        </View>

        <Text style={styles.terms}>
          En continuant, tu acceptes nos conditions d'utilisation et notre politique de confidentialité.
        </Text>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.primary },
  gradient: { ...StyleSheet.absoluteFillObject },
  circle1: {
    position: 'absolute', width: 300, height: 300,
    borderRadius: 150, backgroundColor: 'rgba(255,255,255,0.06)',
    top: -80, right: -80,
  },
  circle2: {
    position: 'absolute', width: 200, height: 200,
    borderRadius: 100, backgroundColor: 'rgba(255,255,255,0.04)',
    bottom: 100, left: -60,
  },
  content: {
    flex: 1, paddingHorizontal: SPACING['2xl'],
    justifyContent: 'center', paddingBottom: SPACING['3xl'],
  },
  logoSection: { alignItems: 'center', marginBottom: SPACING['3xl'] },
  starOfDavid: {
    width: 80, height: 80, borderRadius: RADIUS['2xl'],
    backgroundColor: 'rgba(255,255,255,0.15)',
    alignItems: 'center', justifyContent: 'center', marginBottom: SPACING.lg,
  },
  starText: { fontSize: 40 },
  title: {
    fontSize: FONTS['3xl'], fontWeight: '700', color: COLORS.white,
    textAlign: 'center', marginBottom: SPACING.xs, letterSpacing: 1,
  },
  titleFr: {
    fontSize: FONTS['2xl'], fontWeight: '300', color: 'rgba(255,255,255,0.9)',
    textAlign: 'center', marginBottom: SPACING.sm, letterSpacing: 2,
  },
  subtitle: {
    fontSize: FONTS.base, color: 'rgba(255,255,255,0.7)',
    textAlign: 'center', letterSpacing: 3, textTransform: 'uppercase',
  },
  features: {
    backgroundColor: 'rgba(255,255,255,0.1)',
    borderRadius: RADIUS.xl, padding: SPACING.lg,
    marginBottom: SPACING['2xl'], gap: SPACING.sm,
  },
  feature: { flexDirection: 'row', alignItems: 'center', gap: SPACING.sm },
  featureIcon: {
    width: 36, height: 36, borderRadius: RADIUS.md,
    backgroundColor: COLORS.white, alignItems: 'center', justifyContent: 'center',
  },
  featureLabel: { fontSize: FONTS.base, color: COLORS.white, fontWeight: '500' },
  authSection: { gap: SPACING.sm, marginBottom: SPACING.lg },
  googleBtn: {
    backgroundColor: COLORS.white, borderRadius: RADIUS.xl,
    flexDirection: 'row', alignItems: 'center',
    paddingVertical: SPACING.base, paddingHorizontal: SPACING.xl,
    ...SHADOWS.md,
  },
  btnIcon: {
    width: 32, height: 32, borderRadius: RADIUS.sm,
    backgroundColor: '#4285F4', alignItems: 'center', justifyContent: 'center',
    marginRight: SPACING.sm,
  },
  gLetter: { color: COLORS.white, fontWeight: '700', fontSize: FONTS.base },
  googleBtnText: { flex: 1, textAlign: 'center', fontSize: FONTS.base, fontWeight: '600', color: COLORS.text },
  facebookBtn: {
    backgroundColor: '#1877F2', borderRadius: RADIUS.xl,
    flexDirection: 'row', alignItems: 'center',
    paddingVertical: SPACING.base, paddingHorizontal: SPACING.xl,
  },
  fbIcon: { marginRight: SPACING.sm },
  facebookBtnText: { flex: 1, textAlign: 'center', fontSize: FONTS.base, fontWeight: '600', color: COLORS.white },
  terms: {
    textAlign: 'center', fontSize: FONTS.xs, color: 'rgba(255,255,255,0.5)', lineHeight: 16,
  },
});
