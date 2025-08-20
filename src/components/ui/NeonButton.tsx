import * as Haptics from "expo-haptics";
import { LinearGradient } from "expo-linear-gradient";
import React from "react";
import { Text, TextStyle, TouchableOpacity, ViewStyle } from "react-native";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withTiming,
} from "react-native-reanimated";

interface NeonButtonProps {
  title: string;
  onPress: () => void;
  variant?: "primary" | "secondary" | "ghost";
  size?: "small" | "medium" | "large";
  disabled?: boolean;
  loading?: boolean;
  style?: ViewStyle;
  textStyle?: TextStyle;
}

const AnimatedTouchableOpacity =
  Animated.createAnimatedComponent(TouchableOpacity);
const AnimatedLinearGradient = Animated.createAnimatedComponent(LinearGradient);

export const NeonButton: React.FC<NeonButtonProps> = ({
  title,
  onPress,
  variant = "primary",
  size = "medium",
  disabled = false,
  loading = false,
  style,
  textStyle,
}) => {
  const scale = useSharedValue(1);
  const glowOpacity = useSharedValue(0.7);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const glowStyle = useAnimatedStyle(() => ({
    opacity: glowOpacity.value,
  }));

  const handlePressIn = () => {
    if (!disabled && !loading) {
      scale.value = withSpring(0.95);
      glowOpacity.value = withTiming(1, { duration: 150 });
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    }
  };

  const handlePressOut = () => {
    if (!disabled && !loading) {
      scale.value = withSpring(1);
      glowOpacity.value = withTiming(0.7, { duration: 150 });
    }
  };

  const handlePress = () => {
    if (!disabled && !loading) {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
      onPress();
    }
  };

  const getButtonColors = (): [string, string] => {
    switch (variant) {
      case "primary":
        return ["#00F5FF", "#8A2BE2"];
      case "secondary":
        return ["rgba(138, 43, 226, 0.8)", "rgba(0, 245, 255, 0.8)"];
      case "ghost":
        return ["rgba(255, 255, 255, 0.1)", "rgba(255, 255, 255, 0.05)"];
      default:
        return ["#00F5FF", "#8A2BE2"];
    }
  };

  const getSizeStyles = () => {
    switch (size) {
      case "small":
        return { paddingHorizontal: 16, paddingVertical: 8, borderRadius: 8 };
      case "medium":
        return { paddingHorizontal: 20, paddingVertical: 12, borderRadius: 12 };
      case "large":
        return { paddingHorizontal: 24, paddingVertical: 16, borderRadius: 16 };
      default:
        return { paddingHorizontal: 20, paddingVertical: 12, borderRadius: 12 };
    }
  };

  const getTextSize = () => {
    switch (size) {
      case "small":
        return 14;
      case "medium":
        return 16;
      case "large":
        return 18;
      default:
        return 16;
    }
  };

  const colors = getButtonColors();
  const sizeStyles = getSizeStyles();
  const fontSize = getTextSize();

  return (
    <AnimatedTouchableOpacity
      style={[animatedStyle, style]}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      onPress={handlePress}
      disabled={disabled || loading}
      activeOpacity={0.9}
    >
      {/* Glow effect background */}
      <Animated.View
        style={[
          {
            position: "absolute",
            top: -2,
            left: -2,
            right: -2,
            bottom: -2,
            borderRadius: sizeStyles.borderRadius + 2,
            shadowColor: colors[0],
            shadowOffset: { width: 0, height: 0 },
            shadowOpacity: 1,
            shadowRadius: 10,
            elevation: 10,
          },
          glowStyle,
        ]}
      />

      {/* Main button */}
      <AnimatedLinearGradient
        colors={colors}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={[
          sizeStyles,
          {
            alignItems: "center",
            justifyContent: "center",
            borderWidth: variant === "ghost" ? 1 : 0,
            borderColor: "rgba(255, 255, 255, 0.2)",
            opacity: disabled ? 0.5 : 1,
          },
        ]}
      >
        <Text
          style={[
            {
              color: variant === "ghost" ? "#FFFFFF" : "#FFFFFF",
              fontSize,
              fontWeight: "600",
              textAlign: "center",
            },
            textStyle,
          ]}
        >
          {loading ? "Loading..." : title}
        </Text>
      </AnimatedLinearGradient>
    </AnimatedTouchableOpacity>
  );
};
