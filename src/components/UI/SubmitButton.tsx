import React from "react";
import {
  ActivityIndicator,
  Pressable,
  PressableProps,
  StyleProp,
  StyleSheet,
  Text,
  View,
  ViewStyle,
} from "react-native";

import { COLORS } from "@/constants/colors";

import Button from "./Button";

type Props = {
  disabled?: boolean;
  label?: string;
  onPress?: () => void;
  style?: StyleProp<ViewStyle>;
  isSubmiting?: boolean;
};

const SubmitButton = ({
  disabled,
  label,
  onPress,
  style,
  isSubmiting = false,
}: Props) => {
  return (
    <Button
      style={[styles.button, disabled && { opacity: 0.6 }, style]}
      disabled={disabled}
      onPress={onPress}
    >
      {!isSubmiting ? (
        <Text style={{ color: disabled ? COLORS["grey"] : "white" }}>
          {label || "Submit"}
        </Text>
      ) : (
        <ActivityIndicator size="small" color="white" />
      )}
    </Button>
  );
};

export default SubmitButton;

const styles = StyleSheet.create({
  button: {
    backgroundColor: COLORS["primary"],
    paddingHorizontal: 30,
    paddingVertical: 10,
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 30,
  },
});
