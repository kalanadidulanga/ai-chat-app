import { BlurView } from "expo-blur";
import React from "react";
import { View, ViewStyle } from "react-native";
import Animated from "react-native-reanimated";

interface GlassContainerProps {
  children: React.ReactNode;
  intensity?: number;
  tint?: "light" | "dark" | "default";
  style?: ViewStyle;
  animated?: boolean;
}

const AnimatedBlurView = Animated.createAnimatedComponent(BlurView);

export const GlassContainer: React.FC<GlassContainerProps> = ({
  children,
  intensity = 20,
  tint = "dark",
  style,
  animated = false,
}) => {
  const containerStyle: ViewStyle = {
    borderRadius: 16,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.1)",
    backgroundColor: "rgba(255, 255, 255, 0.05)",
    ...style,
  };

  const BlurComponent = animated ? AnimatedBlurView : BlurView;

  return (
    <BlurComponent intensity={intensity} tint={tint} style={containerStyle}>
      <View
        style={{
          flex: 1,
          padding: 16,
        }}
      >
        {children}
      </View>
    </BlurComponent>
  );
};
