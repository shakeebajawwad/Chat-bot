import { useState, useEffect, useRef } from 'react';
import { 
  collection, 
  query, 
  where, 
  orderBy, 
  onSnapshot, 
  addDoc, 
  setDoc,
  doc,
  deleteDoc,
  getDocs,
} from 'firebase/firestore';
import { db, auth, handleFirestoreError, OperationType } from '../lib/firebase';
import { ChatSession, Message, Role } from '../types';
import { generateChatResponse, summarizeTitle } from '../services/geminiService';

export function useChat(userId: string | undefined) {
  const [sessions, setSessions] = useState<ChatSession[]>([]);
  const [currentSessionId, setCurrentSessionId] = useState<string | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isInitializing, setIsInitializing] = useState(true);

  // Subscribe to sessions
  useEffect(() => {
    if (!userId) return;

    const q = query(
      collection(db, 'chatSessions'),
      where('userId', '==', userId),
      orderBy('updatedAt', 'desc')
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const sessionData = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      } as ChatSession));
      setSessions(sessionData);
      setIsInitializing(false);
    }, (error) => {
      console.error("Session Subscription Error:", error);
    });

    return () => unsubscribe();
  }, [userId]);

  // Subscribe to messages
  useEffect(() => {
    if (!currentSessionId) {
      setMessages([]);
      return;
    }

    const q = query(
      collection(db, 'chatSessions', currentSessionId, 'messages'),
      orderBy('timestamp', 'asc')
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const messageData = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      } as Message));
      setMessages(messageData);
    }, (error) => {
      handleFirestoreError(error, OperationType.GET, `chatSessions/${currentSessionId}/messages`);
    });

    return () => unsubscribe();
  }, [currentSessionId]);

  const sendMessage = async (content: string) => {
    if (!userId) return;
    setIsLoading(true);

    let sessionId = currentSessionId;

    try {
      // 1. Create session if it doesn't exist
      if (!sessionId) {
        const title = await summarizeTitle(content);
        try {
          const sessionRef = await addDoc(collection(db, 'chatSessions'), {
            title,
            userId,
            updatedAt: Date.now()
          });
          sessionId = sessionRef.id;
          setCurrentSessionId(sessionId);
        } catch (error) {
          handleFirestoreError(error, OperationType.CREATE, 'chatSessions');
        }
      }

      if (!sessionId) return; // Should not happen

      // 2. Add user message
      const userMessage = {
        content,
        role: Role.USER,
        timestamp: Date.now()
      };
      
      const sessionRef = doc(db, 'chatSessions', sessionId);
      try {
        await addDoc(collection(sessionRef, 'messages'), userMessage);
        await setDoc(sessionRef, { updatedAt: Date.now() }, { merge: true });
      } catch (error) {
        handleFirestoreError(error, OperationType.WRITE, `chatSessions/${sessionId}/messages`);
      }

      // 3. Get AI response
      // Important: Use use current messages state to build prompt context
      const history = messages.map(m => ({
        role: m.role,
        parts: [{ text: m.content }]
      }));

      const aiResponseContent = await generateChatResponse(content, history);

      // 4. Add AI message
      const aiMessage = {
        content: aiResponseContent,
        role: Role.AI,
        timestamp: Date.now()
      };
      
      try {
        await addDoc(collection(sessionRef, 'messages'), aiMessage);
        await setDoc(sessionRef, { updatedAt: Date.now() }, { merge: true });
      } catch (error) {
        handleFirestoreError(error, OperationType.WRITE, `chatSessions/${sessionId}/messages`);
      }

    } catch (error) {
      console.error("Error in sendMessage:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const createNewChat = () => {
    setCurrentSessionId(null);
    setMessages([]);
  };

  const deleteSession = async (id: string) => {
    try {
      // Delete messages first (optional for Firestore subcollections but good practice)
      const messagesRef = collection(db, 'chatSessions', id, 'messages');
      const messagesSnap = await getDocs(messagesRef);
      const deletePromises = messagesSnap.docs.map(d => deleteDoc(d.ref));
      await Promise.all(deletePromises);
      
      await deleteDoc(doc(db, 'chatSessions', id));
      if (currentSessionId === id) {
        createNewChat();
      }
    } catch (error) {
      console.error("Error deleting session:", error);
    }
  };

  return {
    sessions,
    currentSessionId,
    setCurrentSessionId,
    messages,
    sendMessage,
    createNewChat,
    deleteSession,
    isLoading,
    isInitializing
  };
}
