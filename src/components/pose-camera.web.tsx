import { StyleSheet, Text, View } from 'react-native';

export default function PoseCamera() {
  return (
    <View style={styles.preview}>
      <Text style={styles.eyebrow}>NATIVE FEATURE</Text>
      <Text style={styles.title}>Open this screen on the iPhone development build.</Text>
      <Text style={styles.text}>The browser can preview the UI, but this lesson's MediaPipe camera runs inside the native iOS app.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  preview: { width: '100%', aspectRatio: 0.72, borderRadius: 24, backgroundColor: '#121A29', borderWidth: 1, borderColor: '#243047', alignItems: 'center', justifyContent: 'center', padding: 32 },
  eyebrow: { color: '#B7FF2A', fontSize: 11, fontWeight: '900', letterSpacing: 1.2 },
  title: { color: '#F8FAFC', fontSize: 22, lineHeight: 29, fontWeight: '800', textAlign: 'center', marginTop: 10 },
  text: { color: '#AAB6CA', fontSize: 14, lineHeight: 21, textAlign: 'center', marginTop: 10 },
});
