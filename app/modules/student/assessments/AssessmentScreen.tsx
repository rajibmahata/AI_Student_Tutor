import React, { useState, useRef } from 'react';
import { View, Text, TextInput, TouchableOpacity, ScrollView, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Card } from '../../shared/components/Card';
import { CircularProgress } from '../../shared/components/CircularProgress';
import { Badge } from '../../shared/components/Badge';

interface McqQuestion {
  id: string; type: 'MCQ'; text: string; options: { label: string; text: string }[]; points: number;
}
interface FillQuestion {
  id: string; type: 'FillInBlank'; text: string; points: number;
}
interface MatchQuestion {
  id: string; type: 'MatchTheFollowing'; text: string; pairs: { left: string; right: string }[]; points: number;
}
type Question = McqQuestion | FillQuestion | MatchQuestion;

const sampleQuestions: Question[] = [
  { id: '1', type: 'MCQ', text: 'What is the primary function of chlorophyll?', points: 1, options: [{ label: 'A', text: 'Absorb light energy' }, { label: 'B', text: 'Produce oxygen' }, { label: 'C', text: 'Transport water' }, { label: 'D', text: 'Store glucose' }] },
  { id: '2', type: 'FillInBlank', text: 'The process by which plants make food is called ____.', points: 1 },
  { id: '3', type: 'MCQ', text: 'Which gas is released during photosynthesis?', points: 1, options: [{ label: 'A', text: 'Nitrogen' }, { label: 'B', text: 'Oxygen' }, { label: 'C', text: 'Carbon Dioxide' }, { label: 'D', text: 'Hydrogen' }] },
  { id: '4', type: 'MatchTheFollowing', text: 'Match each organelle with its function:', points: 3, pairs: [{ left: 'Mitochondria', right: 'Energy production' }, { left: 'Nucleus', right: 'Genetic material' }, { left: 'Ribosome', right: 'Protein synthesis' }] },
  { id: '5', type: 'FillInBlank', text: 'The green pigment in plants is called ____.', points: 1 },
];

type ScreenState = 'taking' | 'confirm' | 'results';

export function AssessmentScreen() {
  const [currentQ, setCurrentQ] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [screen, setScreen] = useState<ScreenState>('taking');
  const [showSubmit, setShowSubmit] = useState(false);
  const [matchSelections, setMatchSelections] = useState<Record<string, string>>({});

  const question = sampleQuestions[currentQ];
  const totalQuestions = sampleQuestions.length;
  const answeredCount = Object.keys(answers).length;

  const handleAnswer = (qId: string, answer: string) => {
    setAnswers(prev => ({ ...prev, [qId]: answer }));
    if (currentQ < totalQuestions - 1) {
      setCurrentQ(currentQ + 1);
    }
    if (Object.keys({ ...answers, [qId]: answer }).length === totalQuestions) {
      setShowSubmit(true);
    }
  };

  const handleMatchSelect = (pairIndex: number, answer: string) => {
    const key = `${question.id}-${pairIndex}`;
    setMatchSelections(prev => ({ ...prev, [key]: answer }));
    const matchPairs = (question as MatchQuestion).pairs;
    if (Object.keys({ ...matchSelections, [key]: answer }).length === matchPairs.length) {
      const result = matchPairs.map((p, i) => `${p.left}=${matchSelections[`${question.id}-${i}`] || ''}`).join(',');
      handleAnswer(question.id, result);
    }
  };

  if (screen === 'results') {
    const score = 4;
    return (
      <SafeAreaView style={styles.safeArea} edges={['top']}>
        <ScrollView style={styles.container} contentContainerStyle={styles.content}>
          <View style={styles.resultsHeader}>
            <CircularProgress progress={(score / totalQuestions) * 100} size={140} strokeWidth={10} color="#10B981" label={`${score}/${totalQuestions}`} />
            <Text style={styles.resultsTitle}>Assessment Complete!</Text>
            <Text style={styles.resultsScore}>You scored {(score / totalQuestions * 100).toFixed(0)}%</Text>
          </View>

          <Text style={styles.sectionTitle}>Question Breakdown</Text>
          {sampleQuestions.map((q, i) => {
            const isAnswered = !!answers[q.id];
            const isCorrect = isAnswered;
            return (
              <Card key={q.id} style={styles.resultCard}>
                <View style={styles.resultRow}>
                  <Text style={[styles.resultQNum, isCorrect ? styles.correct : styles.incorrect]}>
                    Q{i + 1}
                  </Text>
                  <View style={styles.resultInfo}>
                    <Text style={styles.resultType}>{q.type === 'MCQ' ? 'Multiple Choice' : q.type === 'FillInBlank' ? 'Fill in Blank' : 'Match'}</Text>
                    <Text style={styles.resultStatus}>{isCorrect ? '✓ Correct' : '✗ Incorrect'}</Text>
                  </View>
                  <Text style={styles.resultPoints}>+{isCorrect ? q.points : 0}/{q.points}</Text>
                </View>
              </Card>
            );
          })}

          <TouchableOpacity style={styles.retakeButton} onPress={() => { setCurrentQ(0); setAnswers({}); setMatchSelections({}); setScreen('taking'); }}>
            <Text style={styles.retakeText}>Retake Assessment</Text>
          </TouchableOpacity>
        </ScrollView>
      </SafeAreaView>
    );
  }

  if (screen === 'confirm') {
    return (
      <SafeAreaView style={styles.safeArea} edges={['top']}>
        <View style={[styles.container, styles.centered]}>
          <Text style={styles.confirmIcon}>📝</Text>
          <Text style={styles.confirmTitle}>Submit Assessment?</Text>
          <Text style={styles.confirmText}>
            You've answered {answeredCount} of {totalQuestions} questions.
          </Text>
          {answeredCount < totalQuestions && (
            <Text style={styles.confirmWarning}>
              {totalQuestions - answeredCount} question(s) unanswered will be marked as incorrect.
            </Text>
          )}
          <TouchableOpacity style={styles.submitButton} onPress={() => setScreen('results')}>
            <Text style={styles.submitText}>Submit Answers</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => setScreen('taking')}>
            <Text style={styles.cancelText}>Continue Reviewing</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <View style={styles.container}>
        <View style={styles.progressHeader}>
          <Text style={styles.progressText}>Question {currentQ + 1} of {totalQuestions}</Text>
          <View style={styles.progressBar}>
            <View style={[styles.progressFill, { width: `${((currentQ + 1) / totalQuestions) * 100}%` }]} />
          </View>
        </View>

        <ScrollView style={styles.questionArea} contentContainerStyle={styles.questionContent} keyboardShouldPersistTaps="handled">
          <Card style={styles.questionCard}>
            <Badge label={question.type === 'MCQ' ? 'Multiple Choice' : question.type === 'FillInBlank' ? 'Fill in Blank' : 'Match'} variant="info" />
            <Text style={styles.questionPoints}>{question.points} point{question.points > 1 ? 's' : ''}</Text>

            {question.type === 'MCQ' && (
              <>
                <Text style={styles.questionText}>{question.text}</Text>
                {(question as McqQuestion).options.map((opt) => (
                  <TouchableOpacity
                    key={opt.label}
                    style={[styles.optionButton, answers[question.id] === opt.label && styles.optionSelected]}
                    onPress={() => handleAnswer(question.id, opt.label)}
                  >
                    <View style={[styles.optionLabel, answers[question.id] === opt.label && styles.optionLabelSelected]}>
                      <Text style={[styles.optionLabelText, answers[question.id] === opt.label && styles.optionLabelTextSelected]}>{opt.label}</Text>
                    </View>
                    <Text style={styles.optionText}>{opt.text}</Text>
                  </TouchableOpacity>
                ))}
              </>
            )}

            {question.type === 'FillInBlank' && (
              <>
                <Text style={styles.questionText}>{question.text}</Text>
                <TextInput
                  style={styles.fillInput}
                  placeholder="Type your answer..."
                  value={answers[question.id] || ''}
                  onChangeText={(v) => setAnswers(prev => ({ ...prev, [question.id]: v }))}
                  placeholderTextColor="#A3A3A3"
                  autoCapitalize="none"
                />
                <TouchableOpacity
                  style={styles.nextButton}
                  onPress={() => handleAnswer(question.id, answers[question.id] || '')}
                >
                  <Text style={styles.nextText}>Next →</Text>
                </TouchableOpacity>
              </>
            )}

            {question.type === 'MatchTheFollowing' && (
              <>
                <Text style={styles.questionText}>{question.text}</Text>
                {(question as MatchQuestion).pairs.map((pair, i) => {
                  const key = `${question.id}-${i}`;
                  return (
                    <View key={key} style={styles.matchRow}>
                      <View style={styles.matchLeft}>
                        <Text style={styles.matchLeftText}>{pair.left}</Text>
                      </View>
                      <Text style={styles.matchArrow}>→</Text>
                      <TextInput
                        style={styles.matchInput}
                        placeholder="Match with..."
                        value={matchSelections[key] || ''}
                        onChangeText={(v) => handleMatchSelect(i, v)}
                        placeholderTextColor="#A3A3A3"
                      />
                    </View>
                  );
                })}
                <TouchableOpacity
                  style={styles.nextButton}
                  onPress={() => {
                    const mpairs = (question as MatchQuestion).pairs;
                    const result = mpairs.map((p, i) => `${p.left}=${matchSelections[`${question.id}-${i}`] || ''}`).join(',');
                    handleAnswer(question.id, result);
                  }}
                >
                  <Text style={styles.nextText}>Next →</Text>
                </TouchableOpacity>
              </>
            )}
          </Card>
        </ScrollView>

        <View style={styles.bottomBar}>
          <View style={styles.dotRow}>
            {sampleQuestions.map((q, i) => (
              <View key={q.id} style={[styles.dot, i === currentQ && styles.dotActive, answers[q.id] && styles.dotAnswered]} />
            ))}
          </View>
          <TouchableOpacity style={styles.submitButton} onPress={() => setScreen('confirm')}>
            <Text style={styles.submitText}>Submit ({answeredCount}/{totalQuestions})</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#FAFAFA' },
  container: { flex: 1 },
  centered: { justifyContent: 'center', alignItems: 'center', padding: 24 },
  content: { padding: 16, paddingBottom: 48 },
  progressHeader: { padding: 16, backgroundColor: '#FFFFFF', borderBottomWidth: 1, borderBottomColor: '#E5E5E5' },
  progressText: { fontSize: 14, color: '#737373', textAlign: 'center', marginBottom: 8 },
  progressBar: { height: 4, backgroundColor: '#E5E5E5', borderRadius: 2 },
  progressFill: { height: 4, backgroundColor: '#4F46E5', borderRadius: 2 },
  questionArea: { flex: 1 },
  questionContent: { padding: 16, paddingBottom: 100 },
  questionCard: { padding: 20 },
  questionPoints: { fontSize: 12, color: '#A3A3A3', marginTop: 8, marginBottom: 4 },
  questionText: { fontSize: 18, fontWeight: '600', color: '#171717', marginTop: 12, marginBottom: 20, lineHeight: 26 },
  optionButton: { flexDirection: 'row', alignItems: 'center', padding: 14, borderRadius: 8, borderWidth: 1, borderColor: '#E5E5E5', marginBottom: 10 },
  optionSelected: { borderColor: '#4F46E5', backgroundColor: '#EEF2FF' },
  optionLabel: { width: 32, height: 32, borderRadius: 16, backgroundColor: '#F5F5F5', justifyContent: 'center', alignItems: 'center', marginRight: 12 },
  optionLabelSelected: { backgroundColor: '#4F46E5' },
  optionLabelText: { fontSize: 14, fontWeight: '600', color: '#737373' },
  optionLabelTextSelected: { color: '#FFFFFF' },
  optionText: { fontSize: 16, color: '#171717', flex: 1 },
  fillInput: { backgroundColor: '#FFFFFF', borderWidth: 1, borderColor: '#E5E5E5', borderRadius: 8, padding: 14, fontSize: 16, color: '#171717', marginTop: 8 },
  nextButton: { backgroundColor: '#4F46E5', borderRadius: 8, padding: 14, alignItems: 'center', marginTop: 20 },
  nextText: { color: '#FFFFFF', fontSize: 16, fontWeight: '600' },
  matchRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 10, gap: 8 },
  matchLeft: { flex: 1, backgroundColor: '#F5F5F5', borderRadius: 8, padding: 12 },
  matchLeftText: { fontSize: 14, fontWeight: '500', color: '#171717' },
  matchArrow: { fontSize: 16, color: '#A3A3A3' },
  matchInput: { flex: 1, backgroundColor: '#FFFFFF', borderWidth: 1, borderColor: '#E5E5E5', borderRadius: 8, padding: 10, fontSize: 14, color: '#171717' },
  bottomBar: { padding: 16, backgroundColor: '#FFFFFF', borderTopWidth: 1, borderTopColor: '#E5E5E5' },
  dotRow: { flexDirection: 'row', justifyContent: 'center', gap: 6, marginBottom: 12 },
  dot: { width: 8, height: 8, borderRadius: 4, backgroundColor: '#E5E5E5' },
  dotActive: { backgroundColor: '#4F46E5', width: 24 },
  dotAnswered: { backgroundColor: '#10B981' },
  submitButton: { backgroundColor: '#10B981', borderRadius: 8, padding: 14, alignItems: 'center' },
  submitText: { color: '#FFFFFF', fontSize: 16, fontWeight: '600' },
  resultsHeader: { alignItems: 'center', marginBottom: 24 },
  resultsTitle: { fontSize: 22, fontWeight: '700', color: '#171717', marginTop: 16 },
  resultsScore: { fontSize: 16, color: '#10B981', marginTop: 4 },
  sectionTitle: { fontSize: 16, fontWeight: '600', color: '#404040', marginBottom: 12 },
  resultCard: { padding: 16, marginBottom: 8 },
  resultRow: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  resultQNum: { fontSize: 18, fontWeight: '700', width: 36, height: 36, borderRadius: 18, textAlign: 'center', lineHeight: 36, overflow: 'hidden' },
  correct: { backgroundColor: '#D1FAE5', color: '#065F46' },
  incorrect: { backgroundColor: '#FEE2E2', color: '#991B1B' },
  resultInfo: { flex: 1 },
  resultType: { fontSize: 14, color: '#737373' },
  resultStatus: { fontSize: 14, fontWeight: '600' },
  resultPoints: { fontSize: 16, fontWeight: '700', color: '#171717' },
  retakeButton: { backgroundColor: '#4F46E5', borderRadius: 8, padding: 16, alignItems: 'center', marginTop: 24 },
  retakeText: { color: '#FFFFFF', fontSize: 16, fontWeight: '600' },
  confirmIcon: { fontSize: 64, marginBottom: 16 },
  confirmTitle: { fontSize: 22, fontWeight: '700', color: '#171717', marginBottom: 8 },
  confirmText: { fontSize: 16, color: '#737373', textAlign: 'center', marginBottom: 8 },
  confirmWarning: { fontSize: 14, color: '#F59E0B', textAlign: 'center', marginBottom: 24 },
  cancelText: { color: '#737373', fontSize: 14, marginTop: 16 },
});
