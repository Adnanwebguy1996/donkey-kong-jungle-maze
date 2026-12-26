import React, { useEffect, useState } from "react";
import { ActivityIndicator, BackHandler, StyleSheet, Text, View } from "react-native";
import { StatusBar } from "expo-status-bar";
import { Asset } from "expo-asset";
import { WebView } from "react-native-webview";

export default function App() {
  const [gameUri, setGameUri] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    let active = true;
    Asset.fromModule(require("./assets/game.html")).downloadAsync()
      .then(asset => {
        if (active && asset.localUri) setGameUri(asset.localUri);
        else if (active) setError("The game file could not be prepared.");
      })
      .catch(() => { if (active) setError("The game could not be loaded. Please restart the app."); });
    return () => { active = false; };
  }, []);

  useEffect(() => {
    const sub = BackHandler.addEventListener("hardwareBackPress", () => true);
    return () => sub.remove();
  }, []);

  return (
    <View style={styles.root}>
      <StatusBar hidden />
      {gameUri ? (
        <WebView
          source={{ uri: gameUri }}
          style={styles.webview}
          originWhitelist={["*"]}
          javaScriptEnabled
          domStorageEnabled
          allowFileAccess
          allowFileAccessFromFileURLs
          allowUniversalAccessFromFileURLs
          mixedContentMode="always"
          mediaPlaybackRequiresUserAction={false}
          allowsInlineMediaPlayback
          setSupportMultipleWindows={false}
          onLoad={() => setLoaded(true)}
          onError={() => setError("The game screen failed to load. Please restart the app.")}
          onHttpError={() => setError("A game resource could not be loaded.")}
        />
      ) : (
        <View style={styles.loading}>
          {error ? <Text style={styles.error}>{error}</Text> : <ActivityIndicator size="large" color="#facc15" />}
          {!error && <Text style={styles.label}>Loading Jungle Maze Adventure…</Text>}
        </View>
      )}
      {!!error && !!gameUri && (
        <View pointerEvents="none" style={styles.errorOverlay}><Text style={styles.error}>{error}</Text></View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: "#022c22" },
  webview: { flex: 1, backgroundColor: "#022c22" },
  loading: { flex: 1, alignItems: "center", justifyContent: "center", gap: 16, backgroundColor: "#022c22" },
  label: { color: "#fff", fontSize: 15 },
  error: { color: "#fff", textAlign: "center", padding: 20 },
  errorOverlay: { position: "absolute", left: 12, right: 12, top: 12, backgroundColor: "#7f1d1d", borderRadius: 10 }
});
