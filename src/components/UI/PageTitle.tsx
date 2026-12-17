import { StyleSheet, Text, View } from "react-native";

import { COLORS } from "@/constants/colors";

type Props = {
  title: string;
};

const PageTitle = ({ title }: Props) => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>{title}</Text>
    </View>
  );
};

export default PageTitle;

const styles = StyleSheet.create({
  container: {
    marginBottom: 12,
  },
  title: {
    fontFamily: "Roboto-Bold",
    fontSize: 22,
    letterSpacing: 0.3,
    color: COLORS["text-primary"],
  },
});
