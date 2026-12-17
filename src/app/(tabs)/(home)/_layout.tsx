import { Stack } from "expo-router";

export const unstable_settings = {
  anchor: "index",
};

const ChatLayout = () => {
  return (
    <Stack>
      <Stack.Screen name="index" options={{ presentation: "card" }} />
      <Stack.Screen
        name="new-chat"
        options={{
          title: "New Chat",
          presentation: "containedModal",
          animation: "flip",
        }}
      />
    </Stack>
  );
};

export default ChatLayout;
