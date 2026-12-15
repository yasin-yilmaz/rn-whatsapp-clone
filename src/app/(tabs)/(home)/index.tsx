import { Button as RNButton, StyleSheet, Text, View } from "react-native";

import { Link } from "expo-router";

import { logout } from "@/services/auth";

const HomeScreen = () => {
  return (
    <View style={styles.container}>
      <Text>Home Screen</Text>

      <View style={{ gap: 8, marginTop: 8 }}>
        <Link href="/chat/123" asChild>
          <RNButton title="Chat Screen" />
        </Link>
        <RNButton title="logout" onPress={logout} />
      </View>
    </View>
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
