import React from "react";

import { Stack } from "expo-router";

const _layout = () => {
  return (
    <Stack>
      <Stack.Screen name="index" options={{ headerShown: false }} />
      <Stack.Screen name="chat-settings" options={{ title: "Chat Settings" }} />
    </Stack>
  );
};

export default _layout;
