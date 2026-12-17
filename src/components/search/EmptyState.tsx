import React from "react";
import { StyleSheet, Text, View } from "react-native";

import { FontAwesome } from "@expo/vector-icons";

import { COLORS } from "@/constants/colors";
import { commonStyles } from "@/constants/styles";

type Props = {
  icon: "users" | "question" | "exclamation-triangle";
  message: string;
};

const EmptyState = ({ icon, message }: Props) => {
  return (
    <View style={[commonStyles.center, { gap: 20 }]}>
      <FontAwesome name={icon} size={56} color={COLORS["lightgrey"]} />
      <Text style={styles.message}>{message}</Text>
    </View>
  );
};

export default EmptyState;

const styles = StyleSheet.create({
  message: {
    color: COLORS["text-primary"],
    fontFamily: "Roboto-Regular",
    letterSpacing: 0.3,
  },
});
