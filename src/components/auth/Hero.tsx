import { StyleSheet, Text, View, ViewStyle } from "react-native";

import { Ionicons } from "@expo/vector-icons";

import { COLORS } from "@/constants/colors";

type Props = {
  style?: ViewStyle;
};

const Hero = ({ style }: Props) => (
  <View style={[styles.hero, style]}>
    <Ionicons name="chatbubbles" size={96} color={COLORS.primary} />
    <Text style={styles.title}>Chat App</Text>
    <Text style={styles.subtitle}>Chat with your friends in real time.</Text>
  </View>
);

export default Hero;

const styles = StyleSheet.create({
  hero: { alignItems: "center", justifyContent: "center", gap: 12 },
  title: { fontSize: 32, fontWeight: "700" },
  subtitle: { color: COLORS.grey, textAlign: "center" },
});
