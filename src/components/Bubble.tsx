import { StyleSheet, Text, View } from "react-native";

import { COLORS } from "@/constants/colors";

type Props = {
  text: string;
  type?: string;
};

const Bubble = ({ text, type = "user" }: Props) => {
  return (
    <View style={styles.wrapper}>
      <View
        style={[
          styles.container,
          type === "system" && {
            backgroundColor: COLORS["beige"],
            alignItems: "center",
            marginTop: 10,
          },
        ]}
      >
        <Text style={[styles.text, type === "system" && { color: "#65644a" }]}>
          {text}
        </Text>
      </View>
    </View>
  );
};

export default Bubble;

const styles = StyleSheet.create({
  wrapper: {
    flexDirection: "row",
    justifyContent: "center",
  },
  container: {
    backgroundColor: "white",
    borderRadius: 6,
    padding: 6,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: "#e2dacc",
  },
  text: {
    fontFamily: "Roboto-Regular",
    letterSpacing: 0.3,
  },
});
