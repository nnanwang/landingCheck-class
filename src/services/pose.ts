import type { PoseFrame, PoseLandmark, TrackedLandmarks } from '@/types/pose';

type MediaPipeLandmark = PoseLandmark & { presence?: number };

const TRACKED_INDEXES = {
  leftShoulder: 11,
  rightShoulder: 12,
  leftHip: 23,
  rightHip: 24,
  leftKnee: 25,
  rightKnee: 26,
  leftAnkle: 27,
  rightAnkle: 28,
} as const;

export function mapMediaPipeLandmarks(points: MediaPipeLandmark[]): PoseFrame | null {
  if (points.length < 29) return null;

  const landmarks = Object.fromEntries(
    Object.entries(TRACKED_INDEXES).map(([name, index]) => [name, points[index]]),
  ) as TrackedLandmarks;

  return { timestamp: Date.now(), landmarks };
}
