import { StyleSheet, Text, TextInput, View } from "react-native";

import { SafeAreaView } from "react-native-safe-area-context";

import { Ionicons } from "@expo/vector-icons";

import { COLORS } from "@/constants/colors";

import BackgroundView from "@/components/UI/BackgroundView";
import Button from "@/components/UI/Button";
import dropletImage from "@/assets/images/droplet.jpeg";

const ChatScreen = () => {
  return (
    <SafeAreaView edges={["bottom", "right", "left"]} style={styles.container}>
      <BackgroundView source={dropletImage}>
        <Text>lorem ipsum</Text>
      </BackgroundView>
      <View style={styles.inputContainer}>
        <Button
          style={styles.mediaButton}
          onPress={() => console.log("clicked")}
        >
          <Ionicons name="add" size={24} color={COLORS["blue"]} />
        </Button>
        <TextInput style={styles.inputBox} />
        <Button style={styles.mediaButton}>
          <Ionicons name="camera-outline" size={24} color={COLORS["blue"]} />
        </Button>
      </View>
    </SafeAreaView>
  );
};

export default ChatScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 8,
    paddingHorizontal: 10,
    height: 50,
    gap: 16,
  },
  inputBox: {
    flex: 1,
    borderWidth: 1,
    borderRadius: 50,
    borderColor: COLORS["lightgrey"],
    paddingHorizontal: 12,
  },
  mediaButton: {
    alignItems: "center",
    justifyContent: "center",
    width: 32,
    height: 32,
  },
});
