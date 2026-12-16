import { PropsWithChildren } from "react";
import { StyleSheet, View, ViewStyle } from "react-native";

type Props = PropsWithChildren & {
  style?: ViewStyle;
};

const PageContainer = ({ style, children }: Props) => {
  return <View style={[styles.container, style]}>{children}</View>;
};

export default PageContainer;

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 20,
    flex: 1,
    backgroundColor: "white",
  },
});
