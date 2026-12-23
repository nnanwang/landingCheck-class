// TypeScript and non-platform fallback. Metro selects pose-camera.native.tsx on
// iOS and pose-camera.web.tsx in the browser.
export { default } from './pose-camera.web';
