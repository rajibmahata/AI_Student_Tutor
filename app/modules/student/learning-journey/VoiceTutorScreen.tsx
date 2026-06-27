import React, { useState, useRef } from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { VoiceButton } from '../../shared/voice-engine/VoiceButton';
import { Card } from '../../shared/components/Card';

interface ChatMessage {
  role: 'student' | 'tutor';
  text: string;
  timestamp: Date;
}

export function VoiceTutorScreen() {
  const [isActive, setIsActive] = useState(false);
  const [voiceState, setVoiceState] = useState<string>('idle');
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: 'tutor', text: "Hi Rahul! I'm your AI tutor. Ready to learn about Photosynthesis?", timestamp: new Date() },
  ]);
  const scrollRef = useRef<ScrollView>(null);

  const handleStateChange = (state: string) => {
    setVoiceState(state);
    if (state === 'listening') {
      setIsActive(true);
    }
  };

  const handleTranscript = (text: string) => {
    setMessages(prev => [...prev, { role: 'student', text, timestamp: new Date() }]);

    setTimeout(() => {
      const responses = [
        "That's a great observation! Let me explain further — photosynthesis happens in the chloroplasts of plant cells.",
        "Excellent point! The chlorophyll pigment captures sunlight energy, which is why leaves appear green.",
        "Good thinking! Remember, the equation is: 6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂. Carbon dioxide and water become glucose and oxygen."
      ];
      const response = responses[Math.floor(Math.random() * responses.length)];
      setMessages(prev => [...prev, { role: 'tutor', text: response, timestamp: new Date() }]);
    }, 2000);
  };

  const handleInterrupt = () => {
    setIsActive(false);
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <View style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.subject}>Science · Photosynthesis</Text>
          <Text style={styles.grade}>Grade 10</Text>
        </View>

        <ScrollView
          ref={scrollRef}
          style={styles.chatArea}
          contentContainerStyle={styles.chatContent}
          onContentSizeChange={() => scrollRef.current?.scrollToEnd({ animated: true })}
        >
          {messages.map((msg, i) => (
            <View key={i} style={[styles.messageRow, msg.role === 'student' ? styles.studentRow : styles.tutorRow]}>
              <Card style={[styles.messageBubble, msg.role === 'student' ? styles.studentBubble : styles.tutorBubble]}>
                <Text style={[styles.messageText, msg.role === 'student' ? styles.studentText : styles.tutorText]}>
                  {msg.text}
                </Text>
              </Card>
            </View>
          ))}
        </ScrollView>

        <View style={styles.voiceArea}>
          <VoiceButton
            onStateChange={handleStateChange}
            onTranscript={handleTranscript}
            size="lg"
          />
          {isActive && voiceState === 'speaking' && (
            <TouchableOpacity onPress={handleInterrupt}>
              <Text style={styles.interruptText}>Tap to interrupt</Text>
            </TouchableOpacity>
          )}
        </View>
      </View>
    </SafeAreaView>
  );
}

import { TouchableOpacity } from 'react-native';

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#FAFAFA' },
  container: { flex: 1 },
  header: { padding: 16, backgroundColor: '#4F46E5', alignItems: 'center' },
  subject: { fontSize: 18, fontWeight: '700', color: '#FFFFFF' },
  grade: { fontSize: 14, color: '#C7D2FE', marginTop: 2 },
  chatArea: { flex: 1 },
  chatContent: { padding: 16, paddingBottom: 16 },
  messageRow: { marginBottom: 12 },
  studentRow: { alignItems: 'flex-end' },
  tutorRow: { alignItems: 'flex-start' },
  messageBubble: { maxWidth: '80%', padding: 14 },
  studentBubble: { backgroundColor: '#4F46E5' },
  tutorBubble: { backgroundColor: '#FFFFFF', borderWidth: 1, borderColor: '#E5E5E5' },
  messageText: { fontSize: 15, lineHeight: 22 },
  studentText: { color: '#FFFFFF' },
  tutorText: { color: '#171717' },
  voiceArea: { padding: 24, backgroundColor: '#FFFFFF', borderTopWidth: 1, borderTopColor: '#E5E5E5', alignItems: 'center' },
  interruptText: { color: '#EF4444', fontSize: 14, marginTop: 12 },
});
