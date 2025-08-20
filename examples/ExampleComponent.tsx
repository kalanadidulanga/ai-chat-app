import React from "react";
import { Text, View } from "react-native";
import { GlassContainer, NeonButton } from "../src";

// Example component showing how to use the reusable components
export const ExampleComponent = () => {
  return (
    <View style={{ flex: 1, padding: 20 }}>
      <GlassContainer style={{ marginBottom: 20 }}>
        <Text style={{ color: "white", fontSize: 18, marginBottom: 10 }}>
          Welcome to AI Chat App
        </Text>
        <Text style={{ color: "rgba(255,255,255,0.7)", fontSize: 14 }}>
          This is an example of the glassmorphism container component.
        </Text>
      </GlassContainer>

      <NeonButton
        title="Get Started"
        onPress={() => console.log("Button pressed!")}
        variant="primary"
        size="large"
      />

      <NeonButton
        title="Secondary Action"
        onPress={() => console.log("Secondary pressed!")}
        variant="secondary"
        size="medium"
        style={{ marginTop: 12 }}
      />

      <NeonButton
        title="Ghost Button"
        onPress={() => console.log("Ghost pressed!")}
        variant="ghost"
        size="small"
        style={{ marginTop: 12 }}
      />
    </View>
  );
};
