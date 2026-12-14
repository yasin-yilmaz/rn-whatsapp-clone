import { Stack } from "expo-router";

import { COLORS } from "@/constants/colors";

import ChatHeader from "@/components/UI/ChatHeader";

const ChatLayout = () => {
  return (
    <Stack>
      <Stack.Screen name="[id]" options={{ title: "Chat" }} />
      <Stack.Screen name="settings" options={{ title: "Chat Settings" }} />
    </Stack>
  );
};

export default ChatLayout;
