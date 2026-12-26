# Jungle Maze Adventure — Android

This is a separate Expo Android app built from the original game in the repository's `main/index.html` and `main/music.mp3`.

The game itself is preserved: the original HTML5 Canvas implementation, levels, controls, AI, scoring, power-ups, sound effects, background music, and local save behavior are bundled into the app's local WebView. The only source adaptation is embedding the repository's own music file as a data URI so it works offline inside the packaged HTML.

The Android app lives in this directory and does not replace or deploy the existing Netlify website.

- Local development: `npm install && npx expo start`
- APK build: `eas build --platform android --profile preview`
