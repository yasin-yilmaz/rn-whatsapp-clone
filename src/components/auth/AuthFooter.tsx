import { StyleSheet, Text, View } from "react-native";

import { Href, Link } from "expo-router";

import { COLORS } from "@/constants/colors";

import SubmitButton from "@/components/UI/SubmitButton";

type Props = {
  onSubmit: () => void;
  disabled: boolean;
  isSubmitting: boolean;
  question: string;
  linkText: string;
  href: Href;
};

const AuthFooter = ({
  onSubmit,
  disabled,
  isSubmitting,
  question,
  linkText,
  href,
}: Props) => (
  <View style={styles.container}>
    <SubmitButton
      label="Submit"
      disabled={disabled}
      isSubmiting={isSubmitting}
      onPress={onSubmit}
    />
    <Text style={styles.text}>
      {question}{" "}
      <Link href={href} style={styles.link}>
        {linkText}
      </Link>
    </Text>
  </View>
);

export default AuthFooter;

const styles = StyleSheet.create({
  container: { marginTop: 20, gap: 8 },
  text: { textAlign: "center", color: COLORS.grey, fontSize: 14 },
  link: { color: COLORS.primary, fontWeight: "600" },
});
