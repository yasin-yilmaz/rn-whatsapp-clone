import { Button, StyleSheet, Text, View } from "react-native";

import { Link } from "expo-router";

const HomeScreen = () => {
  return (
    <View style={styles.container}>
      <Text>Lorem, ipsum dolor.</Text>
      <Link href="/chat-settings" asChild>
        <Button title="Settings" />
      </Link>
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
