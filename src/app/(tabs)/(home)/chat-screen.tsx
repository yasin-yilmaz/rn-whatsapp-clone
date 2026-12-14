import { ComponentRef, useCallback, useRef, useState } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";

import { Stack } from "expo-router";
import { useHeaderHeight } from "expo-router/build/react-navigation/index.js";

import { useSafeAreaInsets } from "react-native-safe-area-context";

import { Feather, Ionicons } from "@expo/vector-icons";

import { COLORS } from "@/constants/colors";

import BackgroundView from "@/components/UI/BackgroundView";
import Button from "@/components/UI/Button";
import dropletImage from "@/assets/images/droplet.jpeg";

const ChatScreen = () => {
  const [messageText, setMessageText] = useState("");

  const inputRef = useRef<ComponentRef<typeof TextInput>>(null);

  const headerHeight = useHeaderHeight();
  const insets = useSafeAreaInsets();

  const sendMessage = useCallback(() => {
    setMessageText("");
    inputRef.current?.focus();
  }, [messageText]);

  return (
    <View style={styles.container}>
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        keyboardVerticalOffset={headerHeight}
        style={styles.container}
      >
        <BackgroundView source={dropletImage}>
          <Text>lorem ipsum</Text>
        </BackgroundView>
        <View style={styles.inputContainer}>
          <Button
            style={styles.mediaButton}
            onPress={() => console.log("clicked")}
          >
            <Ionicons name="add" size={24} color={COLORS["blue"]} />
          </Button>
          <TextInput
            ref={inputRef}
            style={styles.inputBox}
            value={messageText}
            onChangeText={setMessageText}
            onSubmitEditing={sendMessage}
            returnKeyType="send"
          />
          {!messageText ? (
            <Button style={styles.mediaButton}>
              <Ionicons
                name="camera-outline"
                size={24}
                color={COLORS["blue"]}
              />
            </Button>
          ) : (
            <Button
              onPress={sendMessage}
              style={[styles.mediaButton, styles.sendButton]}
            >
              <Feather name="send" size={20} color="white" />
            </Button>
          )}
        </View>
      </KeyboardAvoidingView>
    </View>
  );
};

export default ChatScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 8,
    paddingHorizontal: 10,
    gap: 16,
  },
  inputBox: {
    flex: 1,
    borderWidth: 1,
    borderRadius: 50,
    borderColor: COLORS["lightgrey"],
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  mediaButton: {
    alignItems: "center",
    justifyContent: "center",
    width: 32,
    height: 32,
  },
  sendButton: {
    backgroundColor: COLORS["blue"],
    borderRadius: "100%",
    padding: 4,
    width: 36,
    height: 36,
  },
});
