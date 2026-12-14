import { Pressable, StyleSheet, Text, View } from "react-native";

import { router } from "expo-router";

import { Ionicons } from "@expo/vector-icons";

const ChatHeader = () => {
  return (
    <View style={styles.container}>
      <Pressable onPress={() => router.back()} style={styles.backButton}>
        <Ionicons name="arrow-back" size={24} color="#222222" />
      </Pressable>

      <View style={styles.avatar}>
        <Text style={styles.avatarText}>JD</Text>
      </View>

      <View style={styles.userInfo}>
        <Text style={styles.name}>John Doe</Text>
        <Text style={styles.status}>Online</Text>
      </View>

      <Pressable style={styles.actionButton}>
        <Ionicons name="ellipsis-vertical" size={22} color="#222222" />
      </Pressable>
    </View>
  );
};

export default ChatHeader;

const styles = StyleSheet.create({
  container: {
    height: 70,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 12,
    backgroundColor: "#FFFFFF",
    gap: 12,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: "#E5E5E5",
  },
  backButton: {
    padding: 4,
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: "#EEEEEE",
    alignItems: "center",
    justifyContent: "center",
  },
  avatarText: {
    color: "#222222",
    fontSize: 16,
    fontWeight: "bold",
  },
  userInfo: {
    flex: 1,
    gap: 3,
  },
  name: {
    color: "#222222",
    fontSize: 16,
    fontWeight: "600",
  },
  status: {
    color: "#777777",
    fontSize: 12,
  },
  actionButton: {
    padding: 8,
  },
});
