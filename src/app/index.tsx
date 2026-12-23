import { useRouter } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function HomeScreen() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.badge}>
          <View style={styles.badgeDot} />
          <Text style={styles.badgeText}>BASKETBALL MOVEMENT LAB</Text>
        </View>

        <View style={styles.hero}>
          <Text accessibilityRole="header" style={styles.title}>Land with{`\n`}more control.</Text>
          <Text style={styles.description}>
            LandingCheck uses your iPhone camera to visualize body landmarks during a basketball landing.
          </Text>

          <Pressable
            accessibilityRole="button"
            onPress={() => router.push('/camera')}
            style={({ pressed }) => [styles.button, pressed && styles.buttonPressed]}>
            <Text style={styles.buttonText}>Start Analysis</Text>
            <Text style={styles.arrow}>→</Text>
          </Pressable>

          <Text style={styles.note}>For learning and movement feedback — not a medical diagnosis.</Text>
        </View>

        <View style={styles.lessonCard}>
          <Text style={styles.lessonEyebrow}>CLASS BUILD</Text>
          <Text style={styles.lessonTitle}>What works now</Text>
          <View style={styles.lessonRow}><Text style={styles.check}>✓</Text><Text style={styles.lessonText}>Expo Router navigation</Text></View>
          <View style={styles.lessonRow}><Text style={styles.check}>✓</Text><Text style={styles.lessonText}>Native camera permission</Text></View>
          <View style={styles.lessonRow}><Text style={styles.check}>✓</Text><Text style={styles.lessonText}>MediaPipe pose landmarks</Text></View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0A0F1A',
  },
  content: {
    flexGrow: 1,
    paddingHorizontal: 24,
    paddingTop: 38,
    paddingBottom: 40,
    gap: 28,
  },
  badge: { flexDirection: 'row', alignItems: 'center', alignSelf: 'flex-start', backgroundColor: '#172033', borderRadius: 999, paddingHorizontal: 12, paddingVertical: 8 },
  badgeDot: { width: 8, height: 8, borderRadius: 4, backgroundColor: '#B7FF2A', marginRight: 8 },
  badgeText: { color: '#C7D2E4', fontSize: 11, fontWeight: '800', letterSpacing: 1.1 },
  hero: {
    width: '100%',
    maxWidth: 560,
    alignItems: 'flex-start',
  },
  title: {
    color: '#F8FAFC',
    fontSize: 48,
    lineHeight: 52,
    fontWeight: '900',
    letterSpacing: -2,
    marginBottom: 20,
  },
  description: {
    color: '#AAB6CA',
    fontSize: 18,
    lineHeight: 28,
    marginBottom: 32,
  },
  button: {
    alignSelf: 'stretch',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    minHeight: 56,
    paddingHorizontal: 24,
    paddingVertical: 16,
    borderRadius: 14,
    backgroundColor: '#B7FF2A',
  },
  buttonPressed: {
    opacity: 0.82,
    transform: [{ scale: 0.98 }],
  },
  buttonText: {
    color: '#08100D',
    fontSize: 17,
    fontWeight: '900',
  },
  arrow: { color: '#08100D', fontSize: 24, fontWeight: '800' },
  note: { color: '#718096', fontSize: 12, lineHeight: 18, marginTop: 14 },
  lessonCard: { width: '100%', maxWidth: 560, backgroundColor: '#121A29', borderColor: '#243047', borderWidth: 1, borderRadius: 20, padding: 20 },
  lessonEyebrow: { color: '#B7FF2A', fontSize: 11, fontWeight: '900', letterSpacing: 1.2 },
  lessonTitle: { color: '#F8FAFC', fontSize: 22, fontWeight: '800', marginTop: 7, marginBottom: 14 },
  lessonRow: { flexDirection: 'row', alignItems: 'center', marginTop: 9 },
  check: { color: '#B7FF2A', fontWeight: '900', width: 26 },
  lessonText: { color: '#C7D2E4', fontSize: 15 },
});
