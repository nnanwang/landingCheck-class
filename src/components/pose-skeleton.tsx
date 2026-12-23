import Svg, { Circle, Line } from 'react-native-svg';

import type { TrackedLandmarks, TrackedLandmarkName } from '@/types/pose';

type Props = { landmarks: TrackedLandmarks; width: number; height: number };

const CONNECTIONS: [TrackedLandmarkName, TrackedLandmarkName][] = [
  ['leftShoulder', 'rightShoulder'],
  ['leftShoulder', 'leftHip'],
  ['rightShoulder', 'rightHip'],
  ['leftHip', 'rightHip'],
  ['leftHip', 'leftKnee'],
  ['leftKnee', 'leftAnkle'],
  ['rightHip', 'rightKnee'],
  ['rightKnee', 'rightAnkle'],
];

export function PoseSkeleton({ landmarks, width, height }: Props) {
  const point = (name: TrackedLandmarkName) => ({
    x: landmarks[name].x * width,
    y: landmarks[name].y * height,
  });

  return (
    <Svg width={width} height={height} pointerEvents="none">
      {CONNECTIONS.map(([from, to]) => {
        const start = point(from);
        const end = point(to);
        return <Line key={`${from}-${to}`} x1={start.x} y1={start.y} x2={end.x} y2={end.y} stroke="#B7FF2A" strokeWidth={4} strokeLinecap="round" />;
      })}
      {(Object.keys(landmarks) as TrackedLandmarkName[]).map((name) => {
        const current = point(name);
        return <Circle key={name} cx={current.x} cy={current.y} r={6} fill="#0A0F1A" stroke="#B7FF2A" strokeWidth={3} />;
      })}
    </Svg>
  );
}
