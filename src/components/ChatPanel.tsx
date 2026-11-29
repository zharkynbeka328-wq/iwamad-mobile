import { useEffect, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  Pressable,
  FlatList,
  StyleSheet,
} from 'react-native';
import { useChat } from '../hooks/useChat';
import { sendMessage } from '../lib/chat';
import { requestNotificationPermission } from '../lib/notifications';
import { requestNotificationPermission } from '../lib/notifications';

type Props = {
  eventId: number;
  eventTitle: string;
};

export default function ChatPanel({ eventId, eventTitle }: Props) {
  const { messages, status } = useChat(eventId, eventTitle);
  const [text, setText] = useState('');

  useEffect(() => {
    void requestNotificationPermission();
  }, []);

  useEffect(() => {
    void requestNotificationPermission();
  }, []);

  async function handleSend() {
    const value = text.trim();
    if (!value) return;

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

      <FlatList
        data={[...messages].reverse()}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <Text style={styles.message}>
            {item.author}: {item.text}
          </Text>
        )}
        style={styles.list}
      />

      <View style={styles.inputRow}>
        <TextInput
          style={styles.input}
          placeholder="Write a message"
          value={text}
          onChangeText={setText}
          maxLength={200}
        />
        <Pressable
          style={[styles.button, !text.trim() && styles.disabled]}
          onPress={handleSend}
          disabled={!text.trim()}
        >
          <Text style={styles.buttonText}>Send</Text>
        </Pressable>
      </View>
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
    maxHeight: 220,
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
  disabled: {
    opacity: 0.4,
  },
  buttonText: {
    color: 'white',
    fontWeight: 'bold',
  },
});
