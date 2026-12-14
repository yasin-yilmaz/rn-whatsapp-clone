import type { ReactNode } from "react";
import {
  Platform,
  StyleSheet,
  Text,
  TextInput,
  TextInputProps,
  View,
} from "react-native";

import { COLORS } from "@/constants/colors";

type Props = {
  label: string;
  icon?: ReactNode;
  errorText?: string;
} & TextInputProps;

const Input = ({ label, icon, errorText, ...props }: Props) => {
  return (
    <View style={styles.container}>
      <Text style={styles.label}>{label}</Text>

      <View
        style={[
          styles.inputContainer,
          errorText && { borderColor: "red", backgroundColor: "pink" },
        ]}
      >
        {icon && <View>{icon}</View>}
        <TextInput
          style={styles.input}
          autoCapitalize="none"
          autoCorrect={false}
          {...props}
        />
      </View>
      <View style={styles.errorContainer}>
        {errorText && (
          <Text style={styles.errorText} numberOfLines={1}>
            {errorText}
          </Text>
        )}
      </View>
    </View>
  );
};

export default Input;

const styles = StyleSheet.create({
  container: {
    width: "100%",
  },
  label: {
    marginBottom: 8,
    fontFamily: "Roboto-Bold",
    letterSpacing: 0.3,
    color: COLORS["text-primary"],
  },
  inputContainer: {
    width: "100%",
    backgroundColor: COLORS["bg-muted"],
    paddingHorizontal: 10,
    paddingVertical: Platform.OS === "ios" ? 12 : 0,
    borderRadius: 4,
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    borderWidth: 1,
    borderColor: "transparent",
  },
  input: {
    flex: 1,
    paddingVertical: 12,
    color: COLORS["text-primary"],
    fontFamily: "Roboto-Regular",
    letterSpacing: 0.3,
  },
  errorContainer: {
    marginTop: 2,
    marginBottom: 4,
    height: 18,
  },
  errorText: {
    color: "red",
    fontSize: 12,
    fontFamily: "Roboto-Regular",
    letterSpacing: 0.3,
  },
});
