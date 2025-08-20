import React, { useEffect, useRef, useState } from "react";
import {
  Alert,
  FlatList,
  RefreshControl,
  StatusBar,
  Text,
  View,
} from "react-native";
import Animated, {
  interpolate,
  useAnimatedScrollHandler,
  useAnimatedStyle,
  useSharedValue,
} from "react-native-reanimated";
import { ChatBubble } from "../components/chat/ChatBubble";
import { ChatHeader } from "../components/chat/ChatHeader";
import { MessageInput } from "../components/chat/MessageInput";
import { SettingsModal } from "../components/chat/SettingsModal";
import { AnimatedBackground } from "../components/ui/AnimatedBackground";
import { useChat } from "../hooks/useChat";
import { useChatStore } from "../store/chatStore";
import { Message } from "../types";

const AnimatedFlatList = Animated.createAnimatedComponent(FlatList<Message>);

export const ChatScreen: React.FC = () => {
  const {
    currentSession,
    createNewSession,
    deleteMessage,
    loadSessions,
    apiKey,
  } = useChatStore();

  const { sendMessage, regenerateLastMessage, isLoading, error } = useChat();

  const [refreshing, setRefreshing] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const scrollY = useSharedValue(0);
  const flatListRef = useRef<FlatList<Message>>(null);

  // Load sessions on mount
  useEffect(() => {
    loadSessions();
  }, [loadSessions]);

  // Show API key setup if not configured
  useEffect(() => {
    if (!apiKey && currentSession && currentSession.messages.length === 0) {
      setTimeout(() => {
        Alert.alert(
          "API Key Required",
          "Please set up your OpenRouter API key to start chatting with AI.",
          [
            {
              text: "Setup Later",
              style: "cancel",
            },
            {
              text: "Setup Now",
              onPress: () => {
                setShowSettings(true);
              },
            },
          ]
        );
      }, 1000);
    }
  }, [apiKey, currentSession]);

  const handleSendMessage = (message: string) => {
    if (!apiKey) {
      Alert.alert(
        "API Key Required",
        "Please configure your OpenRouter API key in settings to send messages.",
        [
          {
            text: "Cancel",
            style: "cancel",
          },
          {
            text: "Go to Settings",
            onPress: () => {
              setShowSettings(true);
            },
          },
        ]
      );
      return;
    }

    sendMessage(message);
  };

  const handleNewChat = () => {
    createNewSession();
  };

  const handleMenuPress = () => {
    setShowSettings(true);
  };

  const handleDeleteMessage = (messageId: string) => {
    Alert.alert(
      "Delete Message",
      "Are you sure you want to delete this message?",
      [
        {
          text: "Cancel",
          style: "cancel",
        },
        {
          text: "Delete",
          style: "destructive",
          onPress: () => deleteMessage(messageId),
        },
      ]
    );
  };

  const handleRegenerate = () => {
    Alert.alert(
      "Regenerate Response",
      "Generate a new response for the last message?",
      [
        {
          text: "Cancel",
          style: "cancel",
        },
        {
          text: "Regenerate",
          onPress: regenerateLastMessage,
        },
      ]
    );
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await loadSessions();
    setRefreshing(false);
  };

  const scrollHandler = useAnimatedScrollHandler((event) => {
    scrollY.value = event.contentOffset.y;
  });

  const headerAnimatedStyle = useAnimatedStyle(() => {
    const opacity = interpolate(scrollY.value, [0, 50], [1, 0.9], "clamp");

    return {
      opacity,
    };
  });

  const renderMessage = ({ item, index }: { item: Message; index: number }) => {
    const isLast = index === (currentSession?.messages.length || 0) - 1;

    return (
      <ChatBubble
        message={item}
        onDelete={handleDeleteMessage}
        onRegenerate={handleRegenerate}
        isLast={isLast}
      />
    );
  };

  const getHeaderTitle = () => {
    if (!currentSession) return "AI Assistant";
    if (currentSession.messages.length === 0) return "New Chat";
    return currentSession.title;
  };

  return (
    <View style={{ flex: 1 }}>
      <StatusBar
        barStyle="light-content"
        backgroundColor="transparent"
        translucent
      />

      <AnimatedBackground>
        {/* Header */}
        <Animated.View style={headerAnimatedStyle}>
          <ChatHeader
            title={getHeaderTitle()}
            onMenuPress={handleMenuPress}
            onNewChatPress={handleNewChat}
            isConnected={!!apiKey}
          />
        </Animated.View>

        {/* Messages List */}
        <View style={{ flex: 1 }}>
          {currentSession && currentSession.messages.length > 0 ? (
            <AnimatedFlatList
              ref={flatListRef}
              data={currentSession.messages}
              renderItem={renderMessage}
              keyExtractor={(item) => item.id}
              style={{ flex: 1 }}
              contentContainerStyle={{
                paddingTop: 16,
                paddingBottom: 20,
                flexGrow: 1,
                justifyContent: "flex-end",
              }}
              showsVerticalScrollIndicator={false}
              onScroll={scrollHandler}
              scrollEventThrottle={16}
              onContentSizeChange={() => {
                // Auto-scroll to bottom when content changes (new messages)
                if (flatListRef.current) {
                  flatListRef.current.scrollToEnd({ animated: true });
                }
              }}
              refreshControl={
                <RefreshControl
                  refreshing={refreshing}
                  onRefresh={onRefresh}
                  tintColor="#00F5FF"
                  colors={["#00F5FF", "#8A2BE2"]}
                />
              }
            />
          ) : (
            <View
              style={{
                flex: 1,
                justifyContent: "center",
                alignItems: "center",
                paddingHorizontal: 32,
              }}
            >
              {/* Welcome message */}
              <View
                style={{
                  alignItems: "center",
                  opacity: 0.7,
                }}
              >
                <View
                  style={{
                    width: 80,
                    height: 80,
                    borderRadius: 40,
                    backgroundColor: "rgba(0, 245, 255, 0.1)",
                    alignItems: "center",
                    justifyContent: "center",
                    marginBottom: 24,
                    borderWidth: 2,
                    borderColor: "rgba(0, 245, 255, 0.3)",
                  }}
                >
                  <View
                    style={{
                      width: 40,
                      height: 40,
                      borderRadius: 20,
                      backgroundColor: "#00F5FF",
                      shadowColor: "#00F5FF",
                      shadowOffset: { width: 0, height: 0 },
                      shadowOpacity: 0.8,
                      shadowRadius: 12,
                      elevation: 12,
                    }}
                  />
                </View>

                <Text
                  style={{
                    fontSize: 24,
                    fontWeight: "600",
                    color: "#FFFFFF",
                    textAlign: "center",
                    marginBottom: 8,
                  }}
                >
                  AI Assistant
                </Text>

                <Text
                  style={{
                    fontSize: 16,
                    color: "rgba(255, 255, 255, 0.6)",
                    textAlign: "center",
                    lineHeight: 24,
                  }}
                >
                  {apiKey
                    ? "Start a conversation with your AI assistant"
                    : "Configure your API key in settings to get started"}
                </Text>
              </View>
            </View>
          )}
        </View>

        {/* Message Input */}
        <MessageInput
          onSendMessage={handleSendMessage}
          disabled={isLoading || !apiKey}
          placeholder={
            apiKey ? "Message AI Assistant..." : "API key required..."
          }
        />

        {/* Error Display */}
        {error && (
          <View
            style={{
              position: "absolute",
              top: 100,
              left: 16,
              right: 16,
              backgroundColor: "rgba(255, 107, 107, 0.9)",
              borderRadius: 12,
              padding: 16,
              borderWidth: 1,
              borderColor: "#FF6B6B",
            }}
          >
            <Text
              style={{
                color: "#FFFFFF",
                fontSize: 14,
                fontWeight: "500",
                textAlign: "center",
              }}
            >
              {error}
            </Text>
          </View>
        )}
      </AnimatedBackground>

      {/* Settings Modal */}
      <SettingsModal
        visible={showSettings}
        onClose={() => setShowSettings(false)}
      />
    </View>
  );
};
