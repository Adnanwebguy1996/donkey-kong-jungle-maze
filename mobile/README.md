# Jungle Maze Adventure — Android app

This is the native Expo / React Native port of the original HTML5 game. The original browser game at the repository root is intentionally unchanged.

## Run locally

```bash
cd mobile
npm install
npx expo start
```

## Android APK

The `preview` EAS build profile produces an installable Android APK:

```bash
eas build --platform android --profile preview
```

The Expo project is `@adnan1996webmans-team/jungle-game-2026` (`7645bea5-0c4b-4456-b5bf-3efcb3cacdc0`).

The app includes all three original maze layouts, bananas and power mangoes, ghost chase/flee behavior, lives, score and best-score persistence, pause/resume, background music, and on-screen directional controls. The app reads the existing root-level `music.mp3`, `icon-192.png`, and `icon-512.png` assets; `metro.config.js` includes the repository root for Metro asset resolution.
