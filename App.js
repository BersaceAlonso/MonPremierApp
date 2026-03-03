// App.js — Mon premier composant React Native

import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
      <Text style={styles.titre}>🎉 Bonjour tout le monde !</Text>
      <Text style={styles.sousTitre}>Mon premier app React Native</Text>
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1a1a2e',
    alignItems: 'center',
    justifyContent: 'center',
  },
  titre: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#e94560',
    marginBottom: 10,
  },
  sousTitre: {
    fontSize: 18,
    color: '#ffffff',
    opacity: 0.8,
  },
});