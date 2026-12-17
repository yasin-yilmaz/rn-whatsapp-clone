import { useEffect } from "react";
import { Button as RNButton, StyleSheet, Text, View } from "react-native";

import {
  Link,
  Redirect,
  router,
  Stack,
  useLocalSearchParams,
} from "expo-router";

import openInNew from "@expo/material-symbols/open_in_new.xml";

import { COLORS } from "@/constants/colors";

import { logout } from "@/services/auth";

const HomeScreen = () => {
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
