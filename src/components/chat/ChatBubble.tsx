import { BlurView } from "expo-blur";
import * as Clipboard from "expo-clipboard";
import * as Haptics from "expo-haptics";
import { LinearGradient } from "expo-linear-gradient";
import React, { useEffect } from "react";
import { Alert, Text, TouchableOpacity, View } from "react-native";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withTiming,
} from "react-native-reanimated";
import { Message } from "../../types";
import { TypingIndicator } from "./TypingIndicator";

interface ChatBubbleProps {
  message: Message;
  onDelete?: (messageId: string) => void;
  onRegenerate?: () => void;
  isLast?: boolean;
}

const AnimatedBlurView = Animated.createAnimatedComponent(BlurView);
const AnimatedLinearGradient = Animated.createAnimatedComponent(LinearGradient);

export const ChatBubble: React.FC<ChatBubbleProps> = ({
  message,
  onDelete,
  onRegenerate,
  isLast = false,
}) => {
  const scale = useSharedValue(0);
  const opacity = useSharedValue(0);
  const slideX = useSharedValue(message.role === "user" ? 50 : -50);

  useEffect(() => {
    // Entry animation
    scale.value = withSpring(1, { damping: 15, stiffness: 200 });
    opacity.value = withTiming(1, { duration: 300 });
    slideX.value = withSpring(0, { damping: 20, stiffness: 300 });
  }, [scale, opacity, slideX]);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }, { translateX: slideX.value }],
    opacity: opacity.value,
  }));

  const handleLongPress = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);

    const actions = ["Copy"];
    if (onDelete) actions.push("Delete");
    if (message.role === "assistant" && onRegenerate && isLast) {
      actions.push("Regenerate");
    }

    Alert.alert("Message Options", "Choose an action", [
      {
        text: "Copy",
        onPress: () => {
          Clipboard.setStringAsync(message.content);
          Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
        },
      },
      ...(onDelete
        ? [
            {
              text: "Delete",
              style: "destructive" as const,
              onPress: () => onDelete(message.id),
            },
          ]
        : []),
      ...(message.role === "assistant" && onRegenerate && isLast
        ? [
            {
              text: "Regenerate",
              onPress: onRegenerate,
            },
          ]
        : []),
      {
        text: "Cancel",
        style: "cancel" as const,
      },
    ]);
  };

  const isUser = message.role === "user";
  const isStreaming = message.isStreaming;

  return (
    <Animated.View
      style={[
        {
          marginVertical: 4,
          marginHorizontal: 16,
          alignSelf: isUser ? "flex-end" : "flex-start",
          maxWidth: "80%",
          minWidth: "20%",
        },
        animatedStyle,
      ]}
    >
      <TouchableOpacity
        onLongPress={handleLongPress}
        activeOpacity={0.8}
        delayLongPress={500}
      >
        {isUser ? (
          // User message bubble
          <AnimatedLinearGradient
            colors={["#00F5FF", "#8A2BE2"]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={{
              borderRadius: 20,
              borderBottomRightRadius: 4,
              padding: 16,
              shadowColor: "#00F5FF",
              shadowOffset: { width: 0, height: 4 },
              shadowOpacity: 0.3,
              shadowRadius: 8,
              elevation: 8,
            }}
          >
            <Text
              style={{
                color: "#FFFFFF",
                fontSize: 16,
                lineHeight: 22,
                fontWeight: "500",
              }}
            >
              {message.content}
            </Text>
          </AnimatedLinearGradient>
        ) : (
          // Assistant message bubble
          <AnimatedBlurView
            intensity={20}
            tint="dark"
            style={{
              borderRadius: 20,
              borderBottomLeftRadius: 4,
              overflow: "hidden",
              borderWidth: 1,
              borderColor: "rgba(0, 245, 255, 0.3)",
              backgroundColor: "rgba(255, 255, 255, 0.05)",
              shadowColor: "#8A2BE2",
              shadowOffset: { width: 0, height: 4 },
              shadowOpacity: 0.2,
              shadowRadius: 8,
              elevation: 8,
            }}
          >
            <View style={{ padding: 16 }}>
              {isStreaming && message.content === "" ? (
                <TypingIndicator isVisible={true} dotColor="#00F5FF" />
              ) : (
                <Text
                  style={{
                    color: "#FFFFFF",
                    fontSize: 16,
                    lineHeight: 22,
                    fontWeight: "400",
                  }}
                >
                  {message.content}
                  {isStreaming && (
                    <Text
                      style={{
                        color: "#00F5FF",
                        opacity: 0.8,
                      }}
                    >
                      ▋
                    </Text>
                  )}
                </Text>
              )}
            </View>
          </AnimatedBlurView>
        )}
      </TouchableOpacity>

      {/* Message timestamp */}
      <Text
        style={{
          fontSize: 12,
          color: "rgba(255, 255, 255, 0.5)",
          alignSelf: isUser ? "flex-end" : "flex-start",
          marginTop: 4,
          marginHorizontal: 8,
        }}
      >
        {new Date(message.timestamp).toLocaleTimeString("en-US", {
          hour: "2-digit",
          minute: "2-digit",
        })}
      </Text>
    </Animated.View>
  );
};
