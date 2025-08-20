import AsyncStorage from "@react-native-async-storage/async-storage";
import { create } from "zustand";
import { ChatSession, ChatStore, Message } from "../types";

const STORAGE_KEYS = {
  SESSIONS: "chat_sessions",
  API_KEY: "openrouter_api_key",
  CURRENT_SESSION: "current_session_id",
};

const generateId = (): string => {
  return Date.now().toString() + Math.random().toString(36).substr(2, 9);
};

const createEmptySession = (): ChatSession => ({
  id: generateId(),
  title: "New Chat",
  messages: [],
  createdAt: Date.now(),
  updatedAt: Date.now(),
});

export const useChatStore = create<ChatStore>((set, get) => ({
  currentSession: null,
  sessions: [],
  isLoading: false,
  error: null,
  apiKey: null,

  setApiKey: async (key: string) => {
    try {
      await AsyncStorage.setItem(STORAGE_KEYS.API_KEY, key);
      set({ apiKey: key });
    } catch (error) {
      console.error("Failed to save API key:", error);
    }
  },

  createNewSession: () => {
    const newSession = createEmptySession();
    const { sessions } = get();
    const updatedSessions = [newSession, ...sessions];

    set({
      currentSession: newSession,
      sessions: updatedSessions,
    });

    // Save to storage
    get().saveSessions();
  },

  addMessage: (messageData: Omit<Message, "id" | "timestamp">) => {
    const { currentSession, sessions } = get();
    if (!currentSession) return;

    const newMessage: Message = {
      ...messageData,
      id: generateId(),
      timestamp: Date.now(),
    };

    const updatedSession = {
      ...currentSession,
      messages: [...currentSession.messages, newMessage],
      updatedAt: Date.now(),
      title:
        currentSession.messages.length === 0 && messageData.role === "user"
          ? messageData.content.slice(0, 30) +
            (messageData.content.length > 30 ? "..." : "")
          : currentSession.title,
    };

    const updatedSessions = sessions.map((session) =>
      session.id === currentSession.id ? updatedSession : session
    );

    set({
      currentSession: updatedSession,
      sessions: updatedSessions,
    });

    // Save to storage
    get().saveSessions();
  },

  updateMessage: (messageId: string, content: string) => {
    const { currentSession, sessions } = get();
    if (!currentSession) return;

    const updatedMessages = currentSession.messages.map((message) =>
      message.id === messageId
        ? { ...message, content, isStreaming: false }
        : message
    );

    const updatedSession = {
      ...currentSession,
      messages: updatedMessages,
      updatedAt: Date.now(),
    };

    const updatedSessions = sessions.map((session) =>
      session.id === currentSession.id ? updatedSession : session
    );

    set({
      currentSession: updatedSession,
      sessions: updatedSessions,
    });

    // Save to storage
    get().saveSessions();
  },

  deleteMessage: (messageId: string) => {
    const { currentSession, sessions } = get();
    if (!currentSession) return;

    const updatedMessages = currentSession.messages.filter(
      (message) => message.id !== messageId
    );

    const updatedSession = {
      ...currentSession,
      messages: updatedMessages,
      updatedAt: Date.now(),
    };

    const updatedSessions = sessions.map((session) =>
      session.id === currentSession.id ? updatedSession : session
    );

    set({
      currentSession: updatedSession,
      sessions: updatedSessions,
    });

    get().saveSessions();
  },

  deleteSession: (sessionId: string) => {
    const { sessions, currentSession } = get();
    const updatedSessions = sessions.filter(
      (session) => session.id !== sessionId
    );

    const newCurrentSession =
      sessionId === currentSession?.id
        ? updatedSessions.length > 0
          ? updatedSessions[0]
          : null
        : currentSession;

    set({
      sessions: updatedSessions,
      currentSession: newCurrentSession,
    });

    get().saveSessions();
  },

  setCurrentSession: (sessionId: string) => {
    const { sessions } = get();
    const session = sessions.find((s) => s.id === sessionId);
    if (session) {
      set({ currentSession: session });
      AsyncStorage.setItem(STORAGE_KEYS.CURRENT_SESSION, sessionId);
    }
  },

  setLoading: (loading: boolean) => set({ isLoading: loading }),

  setError: (error: string | null) => set({ error }),

  loadSessions: async () => {
    try {
      // Load API key
      let apiKey = await AsyncStorage.getItem(STORAGE_KEYS.API_KEY);

      // Set default API key for testing if none exists
      if (!apiKey) {
        const defaultApiKey =
          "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";
        await AsyncStorage.setItem(STORAGE_KEYS.API_KEY, defaultApiKey);
        apiKey = defaultApiKey;
      }

      // Load sessions
      const sessionsData = await AsyncStorage.getItem(STORAGE_KEYS.SESSIONS);
      const sessions: ChatSession[] = sessionsData
        ? JSON.parse(sessionsData)
        : [];

      // Load current session
      const currentSessionId = await AsyncStorage.getItem(
        STORAGE_KEYS.CURRENT_SESSION
      );
      const currentSession = currentSessionId
        ? sessions.find((s) => s.id === currentSessionId) ||
          (sessions.length > 0 ? sessions[0] : null)
        : sessions.length > 0
        ? sessions[0]
        : null;

      set({
        apiKey,
        sessions,
        currentSession,
      });
    } catch (error) {
      console.error("Failed to load sessions:", error);
      set({ error: "Failed to load chat history" });
    }
  },

  saveSessions: async () => {
    try {
      const { sessions, currentSession } = get();
      await AsyncStorage.setItem(
        STORAGE_KEYS.SESSIONS,
        JSON.stringify(sessions)
      );
      if (currentSession) {
        await AsyncStorage.setItem(
          STORAGE_KEYS.CURRENT_SESSION,
          currentSession.id
        );
      }
    } catch (error) {
      console.error("Failed to save sessions:", error);
    }
  },
}));
