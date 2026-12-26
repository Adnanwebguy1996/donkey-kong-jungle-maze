import { StatusBar } from 'expo-status-bar';
import { StyleSheet, View } from 'react-native';
import JungleGame from './components/JungleGame';

export default function App() {
  return (
    <View style={styles.container}>
      <JungleGame dom={{ scrollEnabled: false, contentInsetAdjustmentBehavior: 'never' }} />
      <StatusBar hidden />
    </View>
  );
}

const styles = StyleSheet.create({ container: { flex: 1, backgroundColor: '#022c22' } });