import { Button, StyleSheet, Text, View } from "react-native";

import { Link } from "expo-router";

const HomeScreen = () => {
  return (
    <View style={styles.container}>
      <Text>Lorem, ipsum dolor.</Text>

      <Link href="/chat-screen" asChild>
        <Button title="Chat Screen" />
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
