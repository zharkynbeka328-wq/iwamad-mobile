import { initializeAuth } from 'firebase/auth';
import { persistence } from './authPersistence';
import { initializeApp } from 'firebase/app';
import { getDatabase } from 'firebase/database';

const firebaseConfig = {
  apiKey: 'AIzaSyC0z-QNWX5pzOJ0N0IE2YiyrRk8usiNzcQ',
  authDomain: 'iwamad-chat-afc79.firebaseapp.com',
  databaseURL: 'https://' + 'iwamad-chat-afc79-default-rtdb.europe-west1.firebasedatabase.app',
  projectId: 'iwamad-chat-afc79',
  storageBucket: 'iwamad-chat-afc79.firebasestorage.app',
  messagingSenderId: '934500509258',
  appId: '1:934500509258:web:5036aea1509aa5a41fa8b3',
};

export const app = initializeApp(firebaseConfig);
export const db = getDatabase(app);
export const auth = initializeAuth(app, { persistence });