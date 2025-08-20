import { Ionicons } from "@expo/vector-icons";
import { BlurView } from "expo-blur";
import * as Haptics from "expo-haptics";
import React, { useState } from "react";
import {
  Alert,
  KeyboardAvoidingView,
  Modal,
  Platform,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { OpenRouterAPI } from "../../services/openRouterAPI";
import { useChatStore } from "../../store/chatStore";
import { GlassContainer } from "../ui/GlassContainer";
import { NeonButton } from "../ui/NeonButton";

interface SettingsModalProps {
  visible: boolean;
  onClose: () => void;
}

export const SettingsModal: React.FC<SettingsModalProps> = ({
  visible,
  onClose,
}) => {
  const { apiKey, setApiKey } = useChatStore();
  const [tempApiKey, setTempApiKey] = useState(apiKey || "");
  const [isValidating, setIsValidating] = useState(false);
  const insets = useSafeAreaInsets();

  const handleSave = async () => {
    if (!tempApiKey.trim()) {
      Alert.alert("Error", "Please enter an API key");
      return;
    }

    if (!OpenRouterAPI.validateApiKey(tempApiKey)) {
      Alert.alert(
        "Invalid API Key",
        'OpenRouter API keys should start with "sk-or-". Please check your key.'
      );
      return;
    }

    setIsValidating(true);

    try {
      // Test the API key
      const api = new OpenRouterAPI(tempApiKey);
      await api.getChatCompletion([{ role: "user", content: "Hello" }]);

      // If successful, save the key
      await setApiKey(tempApiKey);
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);

      Alert.alert("Success", "API key saved successfully!", [
        { text: "OK", onPress: onClose },
      ]);
    } catch (error) {
      console.error("API key validation error:", error);
      Alert.alert(
        "Invalid API Key",
        "Failed to validate the API key. Please check your key and try again."
      );
    } finally {
      setIsValidating(false);
    }
  };

  const handleClose = () => {
    setTempApiKey(apiKey || "");
    onClose();
  };

  return (
    <Modal
      visible={visible}
      animationType="slide"
      transparent
      statusBarTranslucent
    >
      <BlurView
        intensity={30}
        tint="dark"
        style={{
          flex: 1,
          justifyContent: "flex-end",
        }}
      >
        <TouchableOpacity
          style={{ flex: 1 }}
          activeOpacity={1}
          onPress={handleClose}
        />

        <KeyboardAvoidingView
          behavior={Platform.OS === "ios" ? "padding" : "height"}
          keyboardVerticalOffset={Platform.OS === "ios" ? 20 : 0}
        >
          <View
            style={{
              paddingHorizontal: 16,
              paddingTop: 20,
              paddingBottom: insets.bottom + 20,
            }}
          >
            <GlassContainer
              style={{
                borderTopLeftRadius: 24,
                borderTopRightRadius: 24,
                borderBottomLeftRadius: 16,
                borderBottomRightRadius: 16,
              }}
            >
              {/* Header */}
              <View
                style={{
                  flexDirection: "row",
                  alignItems: "center",
                  justifyContent: "space-between",
                  marginBottom: 24,
                }}
              >
                <Text
                  style={{
                    fontSize: 20,
                    fontWeight: "600",
                    color: "#FFFFFF",
                  }}
                >
                  Settings
                </Text>

                <TouchableOpacity
                  onPress={handleClose}
                  style={{
                    width: 32,
                    height: 32,
                    borderRadius: 16,
                    backgroundColor: "rgba(255, 255, 255, 0.1)",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <Ionicons name="close" size={20} color="#FFFFFF" />
                </TouchableOpacity>
              </View>

              {/* API Key Section */}
              <View style={{ marginBottom: 24 }}>
                <Text
                  style={{
                    fontSize: 16,
                    fontWeight: "500",
                    color: "#FFFFFF",
                    marginBottom: 8,
                  }}
                >
                  OpenRouter API Key
                </Text>

                <Text
                  style={{
                    fontSize: 14,
                    color: "rgba(255, 255, 255, 0.7)",
                    marginBottom: 16,
                    lineHeight: 20,
                  }}
                >
                  Enter your OpenRouter API key to start chatting with AI. You
                  can get one from{" "}
                  <Text style={{ color: "#00F5FF" }}>openrouter.ai</Text>
                </Text>

                <BlurView
                  intensity={10}
                  tint="dark"
                  style={{
                    borderRadius: 12,
                    overflow: "hidden",
                    borderWidth: 1,
                    borderColor: "rgba(255, 255, 255, 0.2)",
                  }}
                >
                  <TextInput
                    style={{
                      fontSize: 16,
                      color: "#FFFFFF",
                      paddingHorizontal: 16,
                      paddingVertical: 14,
                      fontFamily: "monospace",
                    }}
                    value={tempApiKey}
                    onChangeText={setTempApiKey}
                    placeholder="sk-or-v1-..."
                    placeholderTextColor="rgba(255, 255, 255, 0.4)"
                    secureTextEntry
                    autoCapitalize="none"
                    autoCorrect={false}
                  />
                </BlurView>
              </View>

              {/* Action Buttons */}
              <View
                style={{
                  flexDirection: "row",
                  gap: 12,
                }}
              >
                <View style={{ flex: 1 }}>
                  <NeonButton
                    title="Cancel"
                    onPress={handleClose}
                    variant="ghost"
                    size="large"
                  />
                </View>

                <View style={{ flex: 1 }}>
                  <NeonButton
                    title={isValidating ? "Validating..." : "Save"}
                    onPress={handleSave}
                    variant="primary"
                    size="large"
                    disabled={isValidating || !tempApiKey.trim()}
                    loading={isValidating}
                  />
                </View>
              </View>
            </GlassContainer>
          </View>
        </KeyboardAvoidingView>
      </BlurView>
    </Modal>
  );
};
