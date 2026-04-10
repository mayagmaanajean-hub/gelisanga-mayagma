import React from 'react';
import { View, Text, StyleSheet } from 'react-native';


export default function Main() {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Welcome GelisangaMayagma!</Text>
    </View>
  );
}


const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0f172a', // darker background
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20
  },
  text: {
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    color: '#38bdf8',
    textShadowColor: '#f59e0b', // soft orange shadow
    textShadowOffset: { width: 2, height: 2 },
    textShadowRadius: 10,
  }
});

