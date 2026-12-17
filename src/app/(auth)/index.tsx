import { StyleSheet, Text, View } from "react-native";

import { Link } from "expo-router";

import { COLORS } from "@/constants/colors";
import { commonStyles } from "@/constants/styles";

import Hero from "@/components/auth/Hero";

const WelcomeScreen = () => (
  <View style={styles.container}>
    <Hero style={{ flex: 1 }} />

    <Link href="/signup" style={styles.button}>
      Get Started
    </Link>
    <Link href="/signin" style={styles.link}>
      I already have an account
    </Link>
  </View>
);

export default WelcomeScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    paddingBottom: 48,
    gap: 16,
    backgroundColor: "#fff",
  },
  hero: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: 12,
  },
  title: {
    fontSize: 32,
    fontWeight: "700",
  },
  subtitle: {
    color: COLORS.grey,
    textAlign: "center",
  },
  button: {
    backgroundColor: COLORS.primary,
    color: "white",
    textAlign: "center",
    padding: 16,
    borderRadius: 12,
    overflow: "hidden",
    fontWeight: "600",
  },
  link: {
    color: COLORS.primary,
    textAlign: "center",
    fontWeight: "600",
  },
});
