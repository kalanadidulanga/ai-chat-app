import { LinearGradient } from "expo-linear-gradient";
import React, { useEffect } from "react";
import { Dimensions } from "react-native";
import Animated, {
  Easing,
  interpolate,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withTiming,
} from "react-native-reanimated";

const { width, height } = Dimensions.get("window");
const AnimatedLinearGradient = Animated.createAnimatedComponent(LinearGradient);

interface AnimatedBackgroundProps {
  children: React.ReactNode;
}

export const AnimatedBackground: React.FC<AnimatedBackgroundProps> = ({
  children,
}) => {
  const animationProgress = useSharedValue(0);

  useEffect(() => {
    animationProgress.value = withRepeat(
      withTiming(1, {
        duration: 8000,
        easing: Easing.inOut(Easing.sin),
      }),
      -1,
      true
    );
  }, [animationProgress]);

  const backgroundStyle = useAnimatedStyle(() => {
    const translateX = interpolate(
      animationProgress.value,
      [0, 0.5, 1],
      [0, width * 0.1, 0]
    );

    const translateY = interpolate(
      animationProgress.value,
      [0, 0.5, 1],
      [0, -height * 0.05, 0]
    );

    const scale = interpolate(
      animationProgress.value,
      [0, 0.5, 1],
      [1, 1.05, 1]
    );

    return {
      transform: [{ translateX }, { translateY }, { scale }],
    };
  });

  return (
    <Animated.View style={{ flex: 1 }}>
      <AnimatedLinearGradient
        colors={["#0A0A0A", "#1A1A2E", "#16213E", "#0F3460", "#0A0A0A"]}
        locations={[0, 0.25, 0.5, 0.75, 1]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={[
          {
            position: "absolute",
            top: -50,
            left: -50,
            right: -50,
            bottom: -50,
          },
          backgroundStyle,
        ]}
      />

      {/* Overlay gradient for depth */}
      <LinearGradient
        colors={[
          "rgba(0, 245, 255, 0.05)",
          "transparent",
          "rgba(138, 43, 226, 0.05)",
        ]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
        }}
      />

      {/* Floating particles effect */}
      <ParticleField />

      {children}
    </Animated.View>
  );
};

const ParticleField: React.FC = () => {
  const particles = Array.from({ length: 20 }, (_, i) => (
    <FloatingParticle key={i} index={i} />
  ));

  return (
    <Animated.View
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        pointerEvents: "none",
      }}
    >
      {particles}
    </Animated.View>
  );
};

interface FloatingParticleProps {
  index: number;
}

const FloatingParticle: React.FC<FloatingParticleProps> = ({ index }) => {
  const translateY = useSharedValue(0);
  const opacity = useSharedValue(0);
  const scale = useSharedValue(0);

  useEffect(() => {
    const delay = index * 200;
    const duration = 3000 + index * 100;

    // Animate opacity
    opacity.value = withRepeat(
      withTiming(0.6, {
        duration: duration / 2,
        easing: Easing.inOut(Easing.sin),
      }),
      -1,
      true
    );

    // Animate scale
    scale.value = withRepeat(
      withTiming(1, {
        duration: duration,
        easing: Easing.inOut(Easing.sin),
      }),
      -1,
      true
    );

    // Animate vertical movement
    setTimeout(() => {
      translateY.value = withRepeat(
        withTiming(-height, {
          duration: duration * 2,
          easing: Easing.linear,
        }),
        -1,
        false
      );
    }, delay);
  }, [index, opacity, scale, translateY]);

  const particleStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: translateY.value }, { scale: scale.value }],
    opacity: opacity.value,
  }));

  const leftPosition = (index * (width / 20)) % width;
  const size = 2 + (index % 3);

  return (
    <Animated.View
      style={[
        {
          position: "absolute",
          left: leftPosition,
          top: height + 50,
          width: size,
          height: size,
          borderRadius: size / 2,
          backgroundColor: index % 2 === 0 ? "#00F5FF" : "#8A2BE2",
          shadowColor: index % 2 === 0 ? "#00F5FF" : "#8A2BE2",
          shadowOffset: { width: 0, height: 0 },
          shadowOpacity: 0.8,
          shadowRadius: 4,
          elevation: 4,
        },
        particleStyle,
      ]}
    />
  );
};
