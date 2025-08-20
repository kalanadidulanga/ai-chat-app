import { Ionicons } from "@expo/vector-icons";
import { BlurView } from "expo-blur";
import * as Haptics from "expo-haptics";
import { LinearGradient } from "expo-linear-gradient";
import React, { useRef, useState } from "react";
import {
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withTiming,
} from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";

interface MessageInputProps {
  onSendMessage: (message: string) => void;
  disabled?: boolean;
  placeholder?: string;
}

const AnimatedTouchableOpacity =
  Animated.createAnimatedComponent(TouchableOpacity);
const AnimatedLinearGradient = Animated.createAnimatedComponent(LinearGradient);

export const MessageInput: React.FC<MessageInputProps> = ({
  onSendMessage,
  disabled = false,
  placeholder = "Message AI Assistant...",
}) => {
  const [message, setMessage] = useState("");
  const [isFocused, setIsFocused] = useState(false);
  const inputRef = useRef<TextInput>(null);
  const insets = useSafeAreaInsets();

  const buttonScale = useSharedValue(1);
  const inputScale = useSharedValue(1);
  const glowOpacity = useSharedValue(0);

  const canSend = message.trim().length > 0 && !disabled;

  const handleSend = () => {
    if (!canSend) return;

    const trimmedMessage = message.trim();
    setMessage("");
    onSendMessage(trimmedMessage);
    Keyboard.dismiss();
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
  };

  const handleFocus = () => {
    setIsFocused(true);
    inputScale.value = withSpring(1.02);
    glowOpacity.value = withTiming(1, { duration: 200 });
  };

  const handleBlur = () => {
    setIsFocused(false);
    inputScale.value = withSpring(1);
    glowOpacity.value = withTiming(0, { duration: 200 });
  };

  const handleButtonPressIn = () => {
    if (canSend) {
      buttonScale.value = withSpring(0.95);
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    }
  };

  const handleButtonPressOut = () => {
    if (canSend) {
      buttonScale.value = withSpring(1);
    }
  };

  const inputAnimatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: inputScale.value }],
  }));

  const glowAnimatedStyle = useAnimatedStyle(() => ({
    opacity: glowOpacity.value,
  }));

  const buttonAnimatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: buttonScale.value }],
  }));

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      keyboardVerticalOffset={Platform.OS === "ios" ? 20 : 0}
    >
      <View
        style={{
          paddingHorizontal: 16,
          paddingTop: 16,
          paddingBottom: insets.bottom + 16,
          backgroundColor: "transparent",
        }}
      >
        {/* Glow effect */}
        <Animated.View
          style={[
            {
              position: "absolute",
              top: 12,
              left: 12,
              right: 12,
              bottom: insets.bottom + 12,
              borderRadius: 28,
              shadowColor: "#00F5FF",
              shadowOffset: { width: 0, height: 0 },
              shadowOpacity: 0.5,
              shadowRadius: 20,
              elevation: 10,
            },
            glowAnimatedStyle,
          ]}
        />

        <Animated.View
          style={[
            {
              flexDirection: "row",
              alignItems: "flex-end",
              paddingHorizontal: 4,
            },
            inputAnimatedStyle,
          ]}
        >
          {/* Input container */}
          <View style={{ flex: 1, marginRight: 12 }}>
            <BlurView
              intensity={30}
              tint="dark"
              style={{
                borderRadius: 24,
                overflow: "hidden",
                borderWidth: isFocused ? 2 : 1,
                borderColor: isFocused ? "#00F5FF" : "rgba(255, 255, 255, 0.2)",
                backgroundColor: "rgba(255, 255, 255, 0.08)",
              }}
            >
              <TextInput
                ref={inputRef}
                style={{
                  fontSize: 16,
                  color: "#FFFFFF",
                  paddingHorizontal: 20,
                  paddingVertical: 16,
                  maxHeight: 120,
                  minHeight: 52,
                }}
                value={message}
                onChangeText={setMessage}
                onFocus={handleFocus}
                onBlur={handleBlur}
                onSubmitEditing={handleSend}
                placeholder={placeholder}
                placeholderTextColor="rgba(255, 255, 255, 0.5)"
                multiline
                textAlignVertical="center"
                returnKeyType="send"
                blurOnSubmit={false}
                editable={!disabled}
              />
            </BlurView>
          </View>

          {/* Send button */}
          <AnimatedTouchableOpacity
            style={buttonAnimatedStyle}
            onPress={handleSend}
            onPressIn={handleButtonPressIn}
            onPressOut={handleButtonPressOut}
            disabled={!canSend}
            activeOpacity={0.8}
          >
            <AnimatedLinearGradient
              colors={
                canSend
                  ? ["#00F5FF", "#8A2BE2"]
                  : ["rgba(255, 255, 255, 0.1)", "rgba(255, 255, 255, 0.05)"]
              }
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={{
                width: 48,
                height: 48,
                borderRadius: 24,
                alignItems: "center",
                justifyContent: "center",
                shadowColor: canSend ? "#00F5FF" : "transparent",
                shadowOffset: { width: 0, height: 2 },
                shadowOpacity: 0.5,
                shadowRadius: 8,
                elevation: 8,
              }}
            >
              <Ionicons
                name="send"
                size={20}
                color={canSend ? "#FFFFFF" : "rgba(255, 255, 255, 0.3)"}
              />
            </AnimatedLinearGradient>
          </AnimatedTouchableOpacity>
        </Animated.View>
      </View>
    </KeyboardAvoidingView>
  );
};
