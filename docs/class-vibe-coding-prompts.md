# LandingCheck classroom prompts

These are the prompts used to build the classroom demo. Keep each change small, review the files, and test on the iPhone before continuing.

## Prompt 1 — recap: home screen and navigation

> Improve the existing LandingCheck home screen using a clean, dark sports style. Keep the project’s Expo Router structure. The screen should include the app name, a short description of basketball landing analysis, a Start Analysis button, and a short non-medical disclaimer. Create a `/camera` route and make the button navigate to it. Do not add MediaPipe yet. After editing, list the files you changed and explain each change.

## Prompt 2 — recap: native camera permission

> On the existing `/camera` screen, add an iPhone camera preview and a clear camera-permission state. Use the front camera. Add a short instruction telling the user to keep their full body in frame. This project uses a development build, not Expo Go. Do not add pose analysis or calculate any angles yet. After editing, list the files you changed and explain how camera permission works.

## Prompt 3 — next lesson: MediaPipe skeleton overlay

> Add live pose landmark detection to the existing `/camera` screen using `react-native-mediapipe-posedetection`. Keep the camera implementation in a `.native.tsx` component and create a `.web.tsx` fallback so the browser preview does not import native camera code. Track the shoulders, hips, knees, and ankles. Draw bright green joint circles and connecting lines over the camera preview with `react-native-svg`. Show a status label for “Looking for a pose”, “Pose detected”, or an error. Do not calculate knee angles, landing scores, or medical conclusions yet. After editing, list the files you changed, explain the landmark mapping, and give the exact commands needed to rebuild the iOS development build.

## Review questions for students

1. Why do we separate native and web camera components?
2. Why must native package changes be followed by a new iOS build?
3. What is the difference between a landmark and a skeleton connection?
4. Why do we test after each prompt instead of asking AI to build everything at once?
