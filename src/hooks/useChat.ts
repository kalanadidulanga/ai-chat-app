import { useState } from "react";
import { OpenRouterAPI } from "../services/openRouterAPI";
import { useChatStore } from "../store/chatStore";

export const useChat = () => {
  const {
    currentSession,
    sessions,
    isLoading,
    error,
    apiKey,
    addMessage,
    updateMessage,
    setLoading,
    setError,
    createNewSession,
  } = useChatStore();

  const [streamingMessageId, setStreamingMessageId] = useState<string | null>(
    null
  );

  const sendMessage = async (content: string) => {
    if (!apiKey) {
      setError(
        "API key not set. Please configure your OpenRouter API key in settings."
      );
      return;
    }

    if (!currentSession) {
      createNewSession();
    }

    try {
      setLoading(true);
      setError(null);

      // Add user message
      addMessage({
        content,
        role: "user",
      });

      // Create assistant message placeholder
      addMessage({
        content: "",
        role: "assistant",
        isStreaming: true,
      });

      // Get the latest message ID (the assistant message we just added)
      const store = useChatStore.getState();
      const assistantMessage =
        store.currentSession?.messages[
          store.currentSession.messages.length - 1
        ];
      const assistantMessageId = assistantMessage?.id;

      if (!assistantMessageId) {
        throw new Error("Failed to create assistant message");
      }

      setStreamingMessageId(assistantMessageId);

      // Prepare messages for API - get current messages again in case they changed
      const updatedStore = useChatStore.getState();
      const messages =
        updatedStore.currentSession?.messages
          .filter((msg) => msg.content.trim() !== "") // Exclude empty messages
          .map((msg) => ({
            role: msg.role,
            content: msg.content,
          })) || [];

      // The user message should already be in the filtered messages from addMessage above

      console.log("Sending message:", content);
      console.log("Current API key available:", !!apiKey);

      // Initialize OpenRouter API
      const api = new OpenRouterAPI(apiKey);
      let assistantResponse = "";

      console.log("Starting streaming with messages:", messages);
      // Stream the response
      for await (const chunk of api.streamChatCompletion(messages)) {
        assistantResponse += chunk;
        updateMessage(assistantMessageId, assistantResponse);
      }

      console.log(
        "Streaming completed, final response length:",
        assistantResponse.length
      );
      setStreamingMessageId(null);
    } catch (error) {
      console.error("Chat error:", error);
      setError(
        error instanceof Error ? error.message : "Failed to send message"
      );
      setStreamingMessageId(null);
    } finally {
      setLoading(false);
    }
  };

  const regenerateLastMessage = async () => {
    if (!currentSession || !apiKey || currentSession.messages.length < 2) {
      return;
    }

    const lastUserMessage = [...currentSession.messages]
      .reverse()
      .find((msg) => msg.role === "user");

    if (!lastUserMessage) return;

    try {
      setLoading(true);
      setError(null);

      // Remove the last assistant message
      const messagesWithoutLast = currentSession.messages.filter(
        (_, index) => index !== currentSession.messages.length - 1
      );

      // Create new assistant message
      const assistantMessageId =
        Date.now().toString() + Math.random().toString(36).substr(2, 9);
      addMessage({
        content: "",
        role: "assistant",
        isStreaming: true,
      });

      setStreamingMessageId(assistantMessageId);

      // Prepare messages for API (without the last assistant response)
      const messages = messagesWithoutLast.map((msg) => ({
        role: msg.role,
        content: msg.content,
      }));

      const api = new OpenRouterAPI(apiKey);
      let assistantResponse = "";

      for await (const chunk of api.streamChatCompletion(messages)) {
        assistantResponse += chunk;
        updateMessage(assistantMessageId, assistantResponse);
      }

      setStreamingMessageId(null);
    } catch (error) {
      console.error("Regenerate error:", error);
      setError(
        error instanceof Error ? error.message : "Failed to regenerate message"
      );
      setStreamingMessageId(null);
    } finally {
      setLoading(false);
    }
  };

  return {
    currentSession,
    sessions,
    isLoading,
    error,
    apiKey,
    streamingMessageId,
    sendMessage,
    regenerateLastMessage,
  };
};
