import React, { PropsWithChildren } from "react";
import { StyleSheet, Text, View, ViewStyle } from "react-native";

type Props = PropsWithChildren & {
  style?: ViewStyle;
};

const AuthContainer = ({ children, style }: Props) => {
  return <View style={[styles.container, style]}>{children}</View>;
};

export default AuthContainer;

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 20,
    flex: 1,
    backgroundColor: "#fff",
  },
});
