import { Ionicons } from "@expo/vector-icons";
import { BlurView } from "expo-blur";
import * as Haptics from "expo-haptics";
import { LinearGradient } from "expo-linear-gradient";
import React from "react";
import { Text, TouchableOpacity, View } from "react-native";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";

interface ChatHeaderProps {
  title: string;
  onMenuPress?: () => void;
  onNewChatPress?: () => void;
  isConnected?: boolean;
}

const AnimatedTouchableOpacity =
  Animated.createAnimatedComponent(TouchableOpacity);

export const ChatHeader: React.FC<ChatHeaderProps> = ({
  title,
  onMenuPress,
  onNewChatPress,
  isConnected = true,
}) => {
  const insets = useSafeAreaInsets();
  const menuScale = useSharedValue(1);
  const newChatScale = useSharedValue(1);

  const handleMenuPress = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    onMenuPress?.();
  };

  const handleNewChatPress = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    onNewChatPress?.();
  };

  const menuPressIn = () => {
    menuScale.value = withSpring(0.9);
  };

  const menuPressOut = () => {
    menuScale.value = withSpring(1);
  };

  const newChatPressIn = () => {
    newChatScale.value = withSpring(0.9);
  };

  const newChatPressOut = () => {
    newChatScale.value = withSpring(1);
  };

  const menuAnimatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: menuScale.value }],
  }));

  const newChatAnimatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: newChatScale.value }],
  }));

  return (
    <BlurView
      intensity={30}
      tint="dark"
      style={{
        paddingTop: insets.top,
        borderBottomWidth: 1,
        borderBottomColor: "rgba(255, 255, 255, 0.1)",
        backgroundColor: "rgba(0, 0, 0, 0.3)",
      }}
    >
      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "space-between",
          paddingHorizontal: 16,
          paddingVertical: 16,
        }}
      >
        {/* Menu Button */}
        <AnimatedTouchableOpacity
          style={[
            {
              width: 40,
              height: 40,
              borderRadius: 20,
              alignItems: "center",
              justifyContent: "center",
              backgroundColor: "rgba(255, 255, 255, 0.1)",
              borderWidth: 1,
              borderColor: "rgba(255, 255, 255, 0.2)",
            },
            menuAnimatedStyle,
          ]}
          onPress={handleMenuPress}
          onPressIn={menuPressIn}
          onPressOut={menuPressOut}
          activeOpacity={0.8}
        >
          <Ionicons name="menu" size={20} color="#FFFFFF" />
        </AnimatedTouchableOpacity>

        {/* Title Section */}
        <View style={{ flex: 1, alignItems: "center", marginHorizontal: 16 }}>
          <Text
            style={{
              fontSize: 18,
              fontWeight: "600",
              color: "#FFFFFF",
              marginBottom: 2,
            }}
            numberOfLines={1}
            ellipsizeMode="tail"
          >
            {title}
          </Text>

          {/* Connection Status */}
          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              opacity: 0.8,
            }}
          >
            <View
              style={{
                width: 8,
                height: 8,
                borderRadius: 4,
                backgroundColor: isConnected ? "#00FF88" : "#FF6B6B",
                marginRight: 6,
                shadowColor: isConnected ? "#00FF88" : "#FF6B6B",
                shadowOffset: { width: 0, height: 0 },
                shadowOpacity: 0.8,
                shadowRadius: 4,
                elevation: 4,
              }}
            />
            <Text
              style={{
                fontSize: 12,
                color: "rgba(255, 255, 255, 0.7)",
                fontWeight: "500",
              }}
            >
              {isConnected ? "Connected" : "Disconnected"}
            </Text>
          </View>
        </View>

        {/* New Chat Button */}
        <AnimatedTouchableOpacity
          style={[
            {
              width: 40,
              height: 40,
              borderRadius: 20,
              alignItems: "center",
              justifyContent: "center",
              overflow: "hidden",
            },
            newChatAnimatedStyle,
          ]}
          onPress={handleNewChatPress}
          onPressIn={newChatPressIn}
          onPressOut={newChatPressOut}
          activeOpacity={0.8}
        >
          <LinearGradient
            colors={["#00F5FF", "#8A2BE2"]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={{
              width: "100%",
              height: "100%",
              alignItems: "center",
              justifyContent: "center",
              shadowColor: "#00F5FF",
              shadowOffset: { width: 0, height: 2 },
              shadowOpacity: 0.5,
              shadowRadius: 6,
              elevation: 6,
            }}
          >
            <Ionicons name="add" size={22} color="#FFFFFF" />
          </LinearGradient>
        </AnimatedTouchableOpacity>
      </View>
    </BlurView>
  );
};
