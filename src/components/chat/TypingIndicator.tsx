import React, { useEffect } from "react";
import { View } from "react-native";
import Animated, {
  Easing,
  interpolate,
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withRepeat,
  withTiming,
} from "react-native-reanimated";

interface TypingIndicatorProps {
  isVisible?: boolean;
  dotColor?: string;
  size?: "small" | "medium" | "large";
}

export const TypingIndicator: React.FC<TypingIndicatorProps> = ({
  isVisible = true,
  dotColor = "#00F5FF",
  size = "medium",
}) => {
  const dot1 = useSharedValue(0);
  const dot2 = useSharedValue(0);
  const dot3 = useSharedValue(0);

  const getDotSize = () => {
    switch (size) {
      case "small":
        return 4;
      case "medium":
        return 6;
      case "large":
        return 8;
      default:
        return 6;
    }
  };

  const dotSize = getDotSize();

  useEffect(() => {
    if (isVisible) {
      // Animate dot 1
      dot1.value = withRepeat(
        withTiming(1, {
          duration: 600,
          easing: Easing.inOut(Easing.sin),
        }),
        -1,
        true
      );

      // Animate dot 2 with delay
      dot2.value = withDelay(
        200,
        withRepeat(
          withTiming(1, {
            duration: 600,
            easing: Easing.inOut(Easing.sin),
          }),
          -1,
          true
        )
      );

      // Animate dot 3 with delay
      dot3.value = withDelay(
        400,
        withRepeat(
          withTiming(1, {
            duration: 600,
            easing: Easing.inOut(Easing.sin),
          }),
          -1,
          true
        )
      );
    } else {
      dot1.value = 0;
      dot2.value = 0;
      dot3.value = 0;
    }
  }, [isVisible, dot1, dot2, dot3]);

  const dot1Style = useAnimatedStyle(() => {
    const scale = interpolate(dot1.value, [0, 1], [0.5, 1.2]);
    const opacity = interpolate(dot1.value, [0, 0.5, 1], [0.3, 1, 0.3]);

    return {
      transform: [{ scale }],
      opacity,
    };
  });

  const dot2Style = useAnimatedStyle(() => {
    const scale = interpolate(dot2.value, [0, 1], [0.5, 1.2]);
    const opacity = interpolate(dot2.value, [0, 0.5, 1], [0.3, 1, 0.3]);

    return {
      transform: [{ scale }],
      opacity,
    };
  });

  const dot3Style = useAnimatedStyle(() => {
    const scale = interpolate(dot3.value, [0, 1], [0.5, 1.2]);
    const opacity = interpolate(dot3.value, [0, 0.5, 1], [0.3, 1, 0.3]);

    return {
      transform: [{ scale }],
      opacity,
    };
  });

  if (!isVisible) return null;

  return (
    <View
      style={{
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        paddingHorizontal: 16,
        paddingVertical: 8,
      }}
    >
      <Animated.View
        style={[
          {
            width: dotSize,
            height: dotSize,
            borderRadius: dotSize / 2,
            backgroundColor: dotColor,
            marginHorizontal: 2,
            shadowColor: dotColor,
            shadowOffset: { width: 0, height: 0 },
            shadowOpacity: 0.8,
            shadowRadius: 4,
            elevation: 4,
          },
          dot1Style,
        ]}
      />
      <Animated.View
        style={[
          {
            width: dotSize,
            height: dotSize,
            borderRadius: dotSize / 2,
            backgroundColor: dotColor,
            marginHorizontal: 2,
            shadowColor: dotColor,
            shadowOffset: { width: 0, height: 0 },
            shadowOpacity: 0.8,
            shadowRadius: 4,
            elevation: 4,
          },
          dot2Style,
        ]}
      />
      <Animated.View
        style={[
          {
            width: dotSize,
            height: dotSize,
            borderRadius: dotSize / 2,
            backgroundColor: dotColor,
            marginHorizontal: 2,
            shadowColor: dotColor,
            shadowOffset: { width: 0, height: 0 },
            shadowOpacity: 0.8,
            shadowRadius: 4,
            elevation: 4,
          },
          dot3Style,
        ]}
      />
    </View>
  );
};
