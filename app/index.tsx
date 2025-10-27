// app/index.tsx
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import FacebookFeed from '../components/FacebookFeed';

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.logo}>Mini Facebook-like Feed Page</Text>
      </View>
      <FacebookFeed />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f2f2f2',
  },
  header: {
    backgroundColor: '#007AFF',
    padding: 15,
  },
  logo: {
    color: '#fff',
    fontSize: 20,
    fontWeight: 'bold',
    textAlign: 'center',
  },
});
