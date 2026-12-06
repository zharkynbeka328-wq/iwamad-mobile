
import { useEffect, useRef, useState } from 'react';
import {
  DEVICE_ID,
  ChatMessage,
  subscribeToChat,
} from '../lib/chat';
import { notifyNewMessage } from '../lib/notifications';

export function useChat(eventId: number, eventTitle: string) {
  const [messages, setMessages] = useState<ChatMessage[]>([]);

  const [status, setStatus] = useState<
    'connecting' | 'live' | 'error'
  >('connecting');

  const seenIds = useRef<Set<string> | null>(null);

  useEffect(() => {
    setStatus('connecting');
    seenIds.current = null;

    const unsubscribe = subscribeToChat(
      eventId,
      (newMessages) => {
        if (seenIds.current === null) {
          seenIds.current = new Set(
            newMessages.map((message) => message.id)
          );
        } else {
          newMessages.forEach((message) => {
            if (
              !seenIds.current!.has(message.id) &&
              message.deviceId !== DEVICE_ID
            ) {
              void notifyNewMessage(eventTitle, message);
            }

            seenIds.current!.add(message.id);
          });
        }

        setMessages(newMessages);
        setStatus('live');
      },
      () => setStatus('error')
    );

    return unsubscribe;
  }, [eventId, eventTitle]);

  return { messages, status };
}
