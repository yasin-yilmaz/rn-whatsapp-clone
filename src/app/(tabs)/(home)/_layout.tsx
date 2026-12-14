import { Stack } from "expo-router";

const ChatLayout = () => {
  return (
    <Stack>
      <Stack.Screen name="index" options={{ headerShown: false }} />
      <Stack.Screen name="chat-screen" options={{ title: "Chat" }} />
      <Stack.Screen name="chat-settings" options={{ title: "Chat Settings" }} />
    </Stack>
  );
};

export default ChatLayout;
