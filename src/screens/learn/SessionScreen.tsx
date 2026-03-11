// ============================================================
// SESSION SCREEN — La Grande Volonté
// ============================================================
import React, { useState, useEffect, useRef } from 'react';
import {
  View, Text, StyleSheet, TouchableOpacity, Animated,
  SafeAreaView, Dimensions,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import * as Speech from 'expo-speech';
import * as Haptics from 'expo-haptics';
import { useNavigation, useRoute } from '@react-navigation/native';
import { useAuth } from '../../services/AuthContext';
import { recordAnswer, generateMCQ } from '../../services/repetition';
import { COLORS, FONTS, SPACING, RADIUS, SHADOWS, MOTIVATION_MESSAGES } from '../../constants/design';
import { Word, MCQExercise } from '../../types';

// Sample words for demo — in production these come from Firestore
import { SAMPLE_WORDS } from '../../constants/sampleWords';

const { width } = Dimensions.get('window');

type AnswerState = 'idle' | 'correct' | 'wrong';

export default function SessionScreen() {
  const { profile, updateProfile } = useAuth();
  const navigation = useNavigation<any>();
  const route = useRoute<any>();

  const [words] = useState<Word[]>(SAMPLE_WORDS);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [exercise, setExercise] = useState<MCQExercise | null>(null);
  const [selected, setSelected] = useState<string | null>(null);
  const [answerState, setAnswerState] = useState<AnswerState>('idle');
  const [score, setScore] = useState({ correct: 0, wrong: 0, xp: 0 });
  const [sessionWords, setSessionWords] = useState<Word[]>([]);
  const [feedback, setFeedback] = useState('');
  const [showFeedback, setShowFeedback] = useState(false);

  const progressAnim = useRef(new Animated.Value(0)).current;
  const feedbackAnim = useRef(new Animated.Value(0)).current;
  const cardAnim = useRef(new Animated.Value(1)).current;
  const startTime = useRef(Date.now());

  useEffect(() => {
    // Build session (20 questions from SAMPLE_WORDS)
    const shuffled = [...SAMPLE_WORDS].sort(() => Math.random() - 0.5).slice(0, 20);
    setSessionWords(shuffled);
    if (shuffled.length > 0) {
      setExercise(generateMCQ(shuffled[0], SAMPLE_WORDS));
    }
  }, []);

  useEffect(() => {
    if (sessionWords.length > 0) {
      Animated.timing(progressAnim, {
        toValue: currentIndex / sessionWords.length,
        duration: 300,
        useNativeDriver: false,
      }).start();
    }
  }, [currentIndex, sessionWords.length]);

  const speakWord = (text: string) => {
    Speech.speak(text, { language: 'he-IL', rate: 0.8 });
  };

  const handleAnswer = async (option: string) => {
    if (!exercise || answerState !== 'idle') return;
    setSelected(option);

    const correct = option === exercise.correctAnswer;
    setAnswerState(correct ? 'correct' : 'wrong');

    if (correct) {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      const msgs = MOTIVATION_MESSAGES.correct;
      setFeedback(msgs[Math.floor(Math.random() * msgs.length)]);
      setScore(s => ({ ...s, correct: s.correct + 1, xp: s.xp + 10 }));
      if (profile?.uid) await recordAnswer(profile.uid, exercise.word.id, true);
    } else {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
      setFeedback(`✗ Réponse : ${exercise.correctAnswer} (${exercise.word.french})`);
      setScore(s => ({ ...s, wrong: s.wrong + 1 }));
      if (profile?.uid) await recordAnswer(profile.uid, exercise.word.id, false);
    }

    setShowFeedback(true);
    Animated.timing(feedbackAnim, { toValue: 1, duration: 200, useNativeDriver: true }).start();

    // Auto-advance after 1.5s
    setTimeout(() => nextQuestion(), 1500);
  };

  const nextQuestion = () => {
    Animated.sequence([
      Animated.timing(cardAnim, { toValue: 0, duration: 150, useNativeDriver: true }),
      Animated.timing(cardAnim, { toValue: 1, duration: 150, useNativeDriver: true }),
    ]).start();

    setShowFeedback(false);
    setSelected(null);
    setAnswerState('idle');
    feedbackAnim.setValue(0);

    const next = currentIndex + 1;
    if (next >= sessionWords.length) {
      finishSession();
      return;
    }
    setCurrentIndex(next);
    setExercise(generateMCQ(sessionWords[next], SAMPLE_WORDS));
  };

  const finishSession = async () => {
    const duration = Math.floor((Date.now() - startTime.current) / 1000);
    if (profile && updateProfile) {
      await updateProfile({ xp: (profile.xp || 0) + score.xp });
    }
    navigation.replace('Result', {
      sessionData: { correctAnswers: score.correct, wrongAnswers: score.wrong, xpEarned: score.xp, duration },
      wordsLearned: sessionWords,
    });
  };

  if (!exercise) return null;

  const progress = sessionWords.length > 0 ? currentIndex / sessionWords.length : 0;

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.closeBtn}>
          <Ionicons name="close" size={24} color={COLORS.textSecondary} />
        </TouchableOpacity>
        <View style={styles.progressContainer}>
          <View style={styles.progressBar}>
            <Animated.View
              style={[styles.progressFill, {
                width: progressAnim.interpolate({ inputRange: [0, 1], outputRange: ['0%', '100%'] })
              }]}
            />
          </View>
          <Text style={styles.progressText}>{currentIndex + 1}/{sessionWords.length}</Text>
        </View>
        <View style={styles.xpBadge}>
          <Text style={styles.xpText}>+{score.xp} XP</Text>
        </View>
      </View>

      {/* Question card */}
      <Animated.View style={[styles.questionCard, { opacity: cardAnim }]}>
        {/* Hebrew word with audio */}
        <View style={styles.wordSection}>
          <Text style={styles.questionLabel}>Comment dit-on en hébreu ?</Text>
          <View style={styles.frenchWord}>
            <Text style={styles.frenchText}>{exercise.word.french}</Text>
          </View>

          {/* Hebrew hint + audio */}
          <View style={styles.hebrewRow}>
            <View style={styles.hebrewPreview}>
              <Text style={styles.hebrewText}>{exercise.word.hebrew}</Text>
              <Text style={styles.translitText}>{exercise.word.transliteration}</Text>
            </View>
            <TouchableOpacity
              style={styles.audioBtn}
              onPress={() => speakWord(exercise.word.hebrew)}
              activeOpacity={0.7}
            >
              <Ionicons name="volume-high" size={22} color={COLORS.primary} />
            </TouchableOpacity>
          </View>
        </View>

        {/* Options */}
        <View style={styles.options}>
          {exercise.options.map((option, i) => {
            let btnStyle = styles.optionBtn;
            let textStyle = styles.optionText;

            if (selected && answerState !== 'idle') {
              if (option === exercise.correctAnswer) {
                btnStyle = { ...styles.optionBtn, ...styles.optionCorrect };
                textStyle = { ...styles.optionText, color: COLORS.white };
              } else if (option === selected && option !== exercise.correctAnswer) {
                btnStyle = { ...styles.optionBtn, ...styles.optionWrong };
                textStyle = { ...styles.optionText, color: COLORS.white };
              }
            }

            return (
              <TouchableOpacity
                key={i}
                style={btnStyle}
                onPress={() => handleAnswer(option)}
                disabled={answerState !== 'idle'}
                activeOpacity={0.8}
              >
                <Text style={styles.optionLetter}>
                  {['A', 'B', 'C', 'D'][i]}
                </Text>
                <Text style={[textStyle, { textAlign: 'right', flex: 1 }]}>{option}</Text>
              </TouchableOpacity>
            );
          })}
        </View>
      </Animated.View>

      {/* Feedback bar */}
      {showFeedback && (
        <Animated.View
          style={[
            styles.feedbackBar,
            answerState === 'correct' ? styles.feedbackCorrect : styles.feedbackWrong,
            { opacity: feedbackAnim },
          ]}
        >
          <Ionicons
            name={answerState === 'correct' ? 'checkmark-circle' : 'close-circle'}
            size={24}
            color={COLORS.white}
          />
          <Text style={styles.feedbackText}>{feedback}</Text>
        </Animated.View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  header: {
    flexDirection: 'row', alignItems: 'center',
    paddingHorizontal: SPACING.base, paddingVertical: SPACING.sm, gap: SPACING.sm,
  },
  closeBtn: { padding: SPACING.xs },
  progressContainer: { flex: 1, gap: SPACING.xs / 2 },
  progressBar: { height: 8, backgroundColor: COLORS.border, borderRadius: RADIUS.full, overflow: 'hidden' },
  progressFill: { height: '100%', backgroundColor: COLORS.primary, borderRadius: RADIUS.full },
  progressText: { fontSize: FONTS.xs, color: COLORS.textMuted, textAlign: 'right' },
  xpBadge: {
    backgroundColor: COLORS.primaryLighter, borderRadius: RADIUS.full,
    paddingHorizontal: SPACING.sm, paddingVertical: SPACING.xs,
  },
  xpText: { fontSize: FONTS.sm, fontWeight: '700', color: COLORS.primary },
  questionCard: {
    flex: 1, margin: SPACING.base, backgroundColor: COLORS.white,
    borderRadius: RADIUS['2xl'], padding: SPACING.xl, ...SHADOWS.md,
  },
  wordSection: { alignItems: 'center', marginBottom: SPACING['2xl'] },
  questionLabel: { fontSize: FONTS.sm, color: COLORS.textSecondary, marginBottom: SPACING.md },
  frenchWord: {
    backgroundColor: COLORS.primaryLighter, borderRadius: RADIUS.xl,
    paddingHorizontal: SPACING['2xl'], paddingVertical: SPACING.lg, marginBottom: SPACING.lg,
  },
  frenchText: { fontSize: FONTS['2xl'], fontWeight: '700', color: COLORS.primary },
  hebrewRow: { flexDirection: 'row', alignItems: 'center', gap: SPACING.md },
  hebrewPreview: { alignItems: 'center' },
  hebrewText: { fontSize: FONTS.xl, fontWeight: '600', color: COLORS.text, textAlign: 'right' },
  translitText: { fontSize: FONTS.sm, color: COLORS.textSecondary, fontStyle: 'italic' },
  audioBtn: {
    width: 44, height: 44, borderRadius: RADIUS.full,
    backgroundColor: COLORS.primaryLighter, alignItems: 'center', justifyContent: 'center',
  },
  options: { gap: SPACING.sm },
  optionBtn: {
    flexDirection: 'row', alignItems: 'center', gap: SPACING.sm,
    backgroundColor: COLORS.background, borderRadius: RADIUS.xl,
    padding: SPACING.base, borderWidth: 1.5, borderColor: COLORS.border,
  },
  optionCorrect: { backgroundColor: COLORS.success, borderColor: COLORS.success },
  optionWrong: { backgroundColor: COLORS.error, borderColor: COLORS.error },
  optionLetter: {
    width: 28, height: 28, borderRadius: RADIUS.sm,
    backgroundColor: COLORS.white, textAlign: 'center', lineHeight: 28,
    fontSize: FONTS.sm, fontWeight: '700', color: COLORS.textSecondary, overflow: 'hidden',
  },
  optionText: { fontSize: FONTS.base, color: COLORS.text, fontWeight: '500' },
  feedbackBar: {
    position: 'absolute', bottom: 0, left: 0, right: 0,
    flexDirection: 'row', alignItems: 'center', gap: SPACING.sm,
    padding: SPACING.xl, paddingBottom: 40,
  },
  feedbackCorrect: { backgroundColor: COLORS.success },
  feedbackWrong: { backgroundColor: COLORS.error },
  feedbackText: { flex: 1, color: COLORS.white, fontWeight: '600', fontSize: FONTS.base },
});
