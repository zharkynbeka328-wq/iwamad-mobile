
import { useState } from 'react';
import { useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { Pressable, StyleSheet, Text, View } from 'react-native';

export default function HomeScreen() {
  const [likes, setLikes] = useState(0);
  const router = useRouter();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Hello, World!</Text>

      <Text style={styles.name}>
        Zharkynbek Akmaral Tolenbekkyzy
      </Text>

      <Pressable
        style={styles.button}
        onPress={() => setLikes((current) => current + 1)}
      >
        <Text style={styles.buttonText}>Like</Text>
      </Pressable>

      <Text style={styles.likes}>Likes: {likes}</Text>

      <View style={styles.navigation}>
        <Pressable
          style={styles.eventsButton}
          onPress={() => router.push('/events')}
        >
          <Text style={styles.buttonText}>Events</Text>
        </Pressable>

        <Pressable
          style={styles.accountButton}
          onPress={() => router.push('/account')}
        >
          <Text style={styles.buttonText}>Account</Text>
        </Pressable>
      </View>

      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
    gap: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
  },
  name: {
    fontSize: 18,
    textAlign: 'center',
  },
  button: {
    backgroundColor: '#2450D8',
    paddingHorizontal: 28,
    paddingVertical: 12,
    borderRadius: 8,
  },
  navigation: {
    flexDirection: 'row',
    gap: 12,
  },
  eventsButton: {
    backgroundColor: '#252B38',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 8,
    minHeight: 44,
    justifyContent: 'center',
  },
  accountButton: {
    backgroundColor: '#2450D8',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 8,
    minHeight: 44,
    justifyContent: 'center',
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  likes: {
    fontSize: 18,
  },
});
