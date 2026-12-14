import { StyleSheet, Text, View } from "react-native";

import { Link } from "expo-router";

import { KeyboardAwareScrollView } from "react-native-keyboard-controller";

import { Ionicons } from "@expo/vector-icons";

import { COLORS } from "@/constants/colors";

import AuthContainer from "@/components/auth/AuthContainer";
import Input from "@/components/Input";
import SubmitButton from "@/components/UI/SubmitButton";

const SigninScreen = () => {
  return (
    <AuthContainer style={{ paddingTop: 20 }}>
      <KeyboardAwareScrollView
        bottomOffset={130}
        keyboardShouldPersistTaps="handled"
      >
        <View>
          <Input
            label="Email"
            icon={
              <Ionicons name="mail-outline" size={20} color={COLORS["grey"]} />
            }
          />
          <Input
            label="password"
            icon={
              <Ionicons
                name="lock-open-outline"
                size={20}
                color={COLORS["grey"]}
              />
            }
            secureTextEntry
          />
          <View style={{ marginTop: 20, gap: 8 }}>
            <SubmitButton
              label="Submit"
              onPress={() => console.log("Submit Button Clicked")}
            />
            <Text style={styles.footerText}>
              Don't have an account?{" "}
              <Link href="/signup" style={styles.link}>
                Sign up
              </Link>
            </Text>
          </View>
        </View>
      </KeyboardAwareScrollView>
    </AuthContainer>
  );
};

export default SigninScreen;

const styles = StyleSheet.create({
  footerText: {
    textAlign: "center",
    color: COLORS.grey,
    fontSize: 14,
  },
  link: {
    color: COLORS.primary,
    fontWeight: "600",
  },
});
