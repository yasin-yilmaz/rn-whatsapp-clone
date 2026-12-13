import React, { PropsWithChildren } from "react";
import { StyleSheet, Text, View } from "react-native";

import {
  SafeAreaView,
  useSafeAreaInsets,
} from "react-native-safe-area-context";

const ScreenContainer = ({ children }: PropsWithChildren) => {
  const insets = useSafeAreaInsets();

  return (
    <SafeAreaView
      style={[styles.container, { paddingBottom: insets.bottom + 12 }]}
      edges={["top"]}
    >
      {children}
    </SafeAreaView>
  );
};

export default ScreenContainer;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
