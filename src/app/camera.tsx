import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import PoseCamera from '@/components/pose-camera';

export default function CameraScreen() {
  return (
    <SafeAreaView edges={['bottom']} style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <View>
          <Text style={styles.eyebrow}>LIVE POSE LESSON</Text>
          <Text style={styles.title}>Camera + MediaPipe</Text>
          <Text style={styles.description}>Keep your full body in frame. The green skeleton should follow your movement in real time.</Text>
        </View>

        <PoseCamera />

        <View style={styles.card}>
          <Text style={styles.cardTitle}>What the code is doing</Text>
          <Text style={styles.step}><Text style={styles.stepNumber}>1  </Text>Ask for camera permission</Text>
          <Text style={styles.step}><Text style={styles.stepNumber}>2  </Text>Detect 33 pose landmarks</Text>
          <Text style={styles.step}><Text style={styles.stepNumber}>3  </Text>Draw selected joints and connections</Text>
          <Text style={styles.next}>Next: calculate knee angles and landing symmetry.</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0A0F1A' },
  content: { padding: 20, paddingBottom: 40, gap: 22, width: '100%', maxWidth: 620, alignSelf: 'center' },
  eyebrow: { color: '#B7FF2A', fontSize: 11, fontWeight: '900', letterSpacing: 1.3 },
  title: { color: '#F8FAFC', fontSize: 30, fontWeight: '900', letterSpacing: -0.8, marginTop: 6 },
  description: { color: '#AAB6CA', fontSize: 15, lineHeight: 23, marginTop: 8 },
  card: { backgroundColor: '#121A29', borderColor: '#243047', borderWidth: 1, borderRadius: 20, padding: 19 },
  cardTitle: { color: '#F8FAFC', fontSize: 18, fontWeight: '800', marginBottom: 7 },
  step: { color: '#C7D2E4', fontSize: 14, lineHeight: 24 },
  stepNumber: { color: '#B7FF2A', fontWeight: '900' },
  next: { color: '#718096', fontSize: 12, lineHeight: 18, marginTop: 12 },
});
