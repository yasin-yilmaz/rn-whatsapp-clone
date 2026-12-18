import { ComponentRef, useCallback, useMemo, useRef, useState } from "react";
import { StyleSheet, Text, TextInput, View } from "react-native";

import { Stack, useLocalSearchParams } from "expo-router";
import { useHeaderHeight } from "expo-router/build/react-navigation/index.js";

import {
  KeyboardChatScrollView,
  KeyboardStickyView,
} from "react-native-keyboard-controller";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { Feather, Ionicons } from "@expo/vector-icons";

import { COLORS } from "@/constants/colors";
import { useAuthStore } from "@/stores/useAuthStore";
import { useChatUserStore } from "@/stores/useChatUserStore";

import Bubble from "@/components/Bubble";
import BackgroundView from "@/components/UI/BackgroundView";
import Button from "@/components/UI/Button";
import dropletImage from "@/assets/images/droplet.jpeg";

import { createChat } from "@/services/chat.service";

const ChatScreen = () => {
  const chatUser = useChatUserStore((state) => state.chatUser);
  const authUser = useAuthStore((state) => state.user);
  const [chatId, setChatId] = useState<string | null>(null);

  const [messageText, setMessageText] = useState("");

  const inputRef = useRef<ComponentRef<typeof TextInput>>(null);

  const sendMessage = useCallback(async () => {
    if (!authUser || !chatUser) return;
    try {
      let id = chatId;
      if (!id) {
        id = await createChat(chatUser.userId, {
          users: [chatUser.userId, authUser.uid],
        });
        setChatId(id);
      }
    } catch (error) {
    } finally {
      inputRef.current?.focus();
      setMessageText("");
    }
  }, [messageText]);

  return (
    <View style={[styles.container]}>
      <Stack.Screen options={{ title: chatUser?.fullName }} />
      <BackgroundView source={dropletImage}>
        <View style={{ flex: 1 }}>
          <KeyboardChatScrollView
            style={{
              flex: 1,
            }}
          >
            <Bubble text="lorem upsum sit amet" type="system" />
          </KeyboardChatScrollView>

          <KeyboardStickyView offset={{ opened: 0, closed: 0 }}>
            <View style={[styles.inputContainer]}>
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
          </KeyboardStickyView>
        </View>
      </BackgroundView>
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
    backgroundColor: "#fff",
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
