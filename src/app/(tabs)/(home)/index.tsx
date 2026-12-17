import { useEffect } from "react";
import { Button as RNButton, StyleSheet, Text, View } from "react-native";

import {
  Link,
  Redirect,
  router,
  Stack,
  useLocalSearchParams,
} from "expo-router";

import moreVert from "@expo/material-symbols/more_vert.xml";
import openInNew from "@expo/material-symbols/open_in_new.xml";

import { COLORS } from "@/constants/colors";
import { useAuthStore } from "@/stores/useAuthStore";

import { logout } from "@/services/auth";

const HomeScreen = () => {
  const { userId: chatUserId } = useLocalSearchParams<{ userId?: string }>();

  const user = useAuthStore((state) => state.user);

  if (chatUserId && user)
    return (
      <Redirect
        href={{
          pathname: `/chat/[id]`,
          params: { id: chatUserId, users: [chatUserId, user.uid] },
        }}
      />
    );

  return (
    <>
      <Stack.Toolbar placement="right" tintColor={COLORS["blue"]}>
        <Stack.Toolbar.Button
          icon={process.env.EXPO_OS === "ios" ? "newspaper.circle" : openInNew}
          onPress={() => router.push("/new-chat")}
        />
      </Stack.Toolbar>
      <View style={styles.container}>
        <Text>Home Screen</Text>
        {chatUserId && <Text>{chatUserId}</Text>}
        <View style={{ gap: 8, marginTop: 8 }}>
          <Link href="/chat/123" asChild>
            <RNButton title="Chat Screen" />
          </Link>
          <RNButton title="logout" onPress={logout} />
        </View>
      </View>
    </>
  );
};

export default HomeScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
});
