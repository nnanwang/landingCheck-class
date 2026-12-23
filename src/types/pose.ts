export type TrackedLandmarkName =
  | 'leftShoulder'
  | 'rightShoulder'
  | 'leftHip'
  | 'rightHip'
  | 'leftKnee'
  | 'rightKnee'
  | 'leftAnkle'
  | 'rightAnkle';

export type PoseLandmark = {
  x: number;
  y: number;
  z?: number;
  visibility?: number;
};

export type TrackedLandmarks = Record<TrackedLandmarkName, PoseLandmark>;

export type PoseFrame = {
  timestamp: number;
  landmarks: TrackedLandmarks;
};
