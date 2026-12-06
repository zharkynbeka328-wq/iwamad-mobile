
import { useEffect, useState } from 'react';
import {
  View,
  Text,
  Pressable,
  StyleSheet,
} from 'react-native';

import { Redirect } from 'expo-router';
import { useAuth } from '../context/AuthContext';
import { signOutUser } from '../lib/auth';
import { decodeTokenPayload } from '../lib/jwt';

export default function AccountScreen() {
  const { user, status } = useAuth();
  const [minutes, setMinutes] = useState<number | null>(null);

  useEffect(() => {
    let active = true;

    setMinutes(null);

    if (user) {
      user.getIdToken()
        .then((token) => {
          const payload = decodeTokenPayload(token);

          const remaining = Math.round(
            (payload.exp * 1000 - Date.now()) / 60000
          );

          if (active) {
            setMinutes(remaining);
          }
        })
        .catch((error) => {
          console.error('Could not decode token:', error);
        });
    }

    return () => {
      active = false;
    };
  }, [user]);

  if (status === 'loading') {
    return (
      <View style={styles.container}>
        <Text>Checking sign-in</Text>
      </View>
    );
  }

  if (!user) {
    return <Redirect href="/login" />;
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Account</Text>

      <Text style={styles.info}>
        Signed in as {user.email}
      </Text>

      {minutes !== null && (
        <Text style={styles.token}>
          Token expires in {minutes} min
        </Text>
      )}

      <Pressable
        style={styles.button}
        onPress={() => signOutUser()}
      >
        <Text style={styles.buttonText}>Sign out</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    gap: 16,
    backgroundColor: '#ffffff',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#111827',
  },
  info: {
    fontSize: 16,
    color: '#111827',
  },
  token: {
    fontSize: 14,
    color: '#626B7A',
  },
  button: {
    backgroundColor: '#2563eb',
    minHeight: 48,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
  },
});
