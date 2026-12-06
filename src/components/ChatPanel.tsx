
import { useEffect, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  Pressable,
  StyleSheet,
} from 'react-native';
import { router } from 'expo-router';
import { useChat } from '../hooks/useChat';
import { useAuth } from '../context/AuthContext';
import { sendMessage } from '../lib/chat';
import { requestNotificationPermission } from '../lib/notifications';

type Props = {
  eventId: number;
  eventTitle: string;
};

export default function ChatPanel({ eventId, eventTitle }: Props) {
  const { messages, status } = useChat(eventId, eventTitle);
  const { user } = useAuth();
  const [text, setText] = useState('');

  useEffect(() => {
    void requestNotificationPermission();
  }, []);

  async function handleSend() {
    const value = text.trim();

    if (!value || !user) return;

    try {
      await sendMessage(eventId, value);
      setText('');
    } catch (error) {
      console.error('Message could not be sent:', error);
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Live chat</Text>

      <Text style={styles.status}>
        {status === 'connecting'
          ? 'Connecting...'
          : status === 'error'
          ? 'Chat unavailable'
          : messages.length === 0
          ? 'No messages yet'
          : ''}
      </Text>

      <View style={styles.list}>
        {[...messages].reverse().map((item) => (
          <Text key={item.id} style={styles.message}>
            {item.author}: {item.text}
          </Text>
        ))}
      </View>

      {user ? (
        <View style={styles.inputRow}>
          <TextInput
            style={styles.input}
            placeholder="Write a message"
            value={text}
            onChangeText={setText}
            maxLength={200}
          />

          <Pressable
            style={[
              styles.button,
              !text.trim() && styles.disabled,
            ]}
            onPress={handleSend}
            disabled={!text.trim()}
          >
            <Text style={styles.buttonText}>Send</Text>
          </Pressable>
        </View>
      ) : (
        <Pressable
          style={styles.signInButton}
          onPress={() => router.push('/login')}
        >
          <Text style={styles.buttonText}>
            Sign in to chat
          </Text>
        </Pressable>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 16,
    marginTop: 20,
    backgroundColor: '#f3f4f6',
    borderRadius: 12,
  },
  heading: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  status: {
    color: '#666',
    marginBottom: 8,
  },
  list: {
    gap: 4,
  },
  message: {
    paddingVertical: 6,
    color: '#222',
  },
  inputRow: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 12,
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    paddingHorizontal: 10,
    minHeight: 44,
    backgroundColor: 'white',
  },
  button: {
    backgroundColor: '#2563eb',
    borderRadius: 8,
    paddingHorizontal: 16,
    justifyContent: 'center',
    minHeight: 44,
  },
  signInButton: {
    backgroundColor: '#2563eb',
    borderRadius: 8,
    minHeight: 48,
    marginTop: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  disabled: {
    opacity: 0.4,
  },
  buttonText: {
    color: 'white',
    fontWeight: 'bold',
  },
});
