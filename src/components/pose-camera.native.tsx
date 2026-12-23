import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import {
  Delegate,
  MediapipeCamera,
  type PoseDetectionResultBundle,
  RunningMode,
  usePoseDetection,
  type ViewCoordinator,
} from 'react-native-mediapipe-posedetection';
import { useCameraPermission } from 'react-native-vision-camera';

import { PoseSkeleton } from '@/components/pose-skeleton';
import { mapMediaPipeLandmarks } from '@/services/pose';
import type { PoseFrame } from '@/types/pose';

function projectToCameraView(result: PoseDetectionResultBundle, coordinator: ViewCoordinator, width: number, height: number) {
  const points = result.results[0]?.landmarks[0] ?? [];
  if (!points.length || width <= 1 || height <= 1) return points;

  const frameDimensions = coordinator.getFrameDims(result);
  return points.map((landmark) => {
    const projected = coordinator.convertPoint(frameDimensions, landmark);
    return { ...landmark, x: projected.x / width, y: projected.y / height };
  });
}

export default function PoseCamera() {
  const { hasPermission, requestPermission } = useCameraPermission();
  const [frame, setFrame] = useState<PoseFrame | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [size, setSize] = useState({ width: 1, height: 1 });

  const solution = usePoseDetection(
    {
      onResults: (result, coordinator) => {
        const projected = projectToCameraView(result, coordinator, size.width, size.height);
        const nextFrame = mapMediaPipeLandmarks(projected);
        if (nextFrame) setFrame(nextFrame);
      },
      onError: (nextError) => setError(nextError.message),
    },
    RunningMode.LIVE_STREAM,
    'pose_landmarker_lite.task',
    {
      numPoses: 1,
      minPoseDetectionConfidence: 0.5,
      minPosePresenceConfidence: 0.5,
      minTrackingConfidence: 0.5,
      delegate: Delegate.GPU,
      mirrorMode: 'mirror-front-only',
      fpsMode: 15,
    },
  );

  if (!hasPermission) {
    return (
      <View style={[styles.camera, styles.center]}>
        <Text style={styles.permissionTitle}>Camera permission needed</Text>
        <Text style={styles.permissionText}>The live image is processed on this device for pose tracking.</Text>
        <Pressable style={styles.permissionButton} onPress={requestPermission}>
          <Text style={styles.permissionButtonText}>Allow Camera</Text>
        </Pressable>
      </View>
    );
  }

  return (
    <View style={styles.camera} onLayout={(event) => setSize(event.nativeEvent.layout)}>
      <MediapipeCamera style={StyleSheet.absoluteFill} activeCamera="front" resizeMode="cover" solution={solution} />
      {frame && <PoseSkeleton landmarks={frame.landmarks} width={size.width} height={size.height} />}
      <View style={styles.status}>
        <View style={[styles.statusDot, error && styles.errorDot]} />
        <Text style={styles.statusText}>{error ? 'Tracking error' : frame ? 'Pose detected' : 'Looking for a pose'}</Text>
      </View>
      {!frame && !error && <Text style={styles.hint}>Step back until your shoulders, hips, knees, and ankles are visible.</Text>}
      {error && <Text style={styles.hint}>{error}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  camera: { width: '100%', aspectRatio: 0.72, overflow: 'hidden', borderRadius: 24, backgroundColor: '#121A29' },
  center: { alignItems: 'center', justifyContent: 'center', padding: 28 },
  permissionTitle: { color: '#F8FAFC', fontSize: 21, fontWeight: '800', textAlign: 'center' },
  permissionText: { color: '#AAB6CA', fontSize: 14, lineHeight: 21, textAlign: 'center', marginTop: 10 },
  permissionButton: { backgroundColor: '#B7FF2A', paddingHorizontal: 22, paddingVertical: 13, borderRadius: 999, marginTop: 20 },
  permissionButtonText: { color: '#08100D', fontWeight: '900' },
  status: { position: 'absolute', top: 14, left: 14, flexDirection: 'row', alignItems: 'center', backgroundColor: 'rgba(10,15,26,0.84)', paddingHorizontal: 12, paddingVertical: 8, borderRadius: 999 },
  statusDot: { width: 8, height: 8, borderRadius: 4, backgroundColor: '#B7FF2A', marginRight: 7 },
  errorDot: { backgroundColor: '#FB7185' },
  statusText: { color: '#F8FAFC', fontSize: 12, fontWeight: '800' },
  hint: { position: 'absolute', right: 14, bottom: 14, left: 14, color: '#F8FAFC', backgroundColor: 'rgba(10,15,26,0.84)', borderRadius: 12, padding: 11, fontSize: 12, lineHeight: 17, textAlign: 'center' },
});
