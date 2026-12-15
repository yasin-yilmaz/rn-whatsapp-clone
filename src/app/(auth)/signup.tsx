import { StyleSheet, Text, View } from "react-native";

import { Link } from "expo-router";

import { KeyboardAwareScrollView } from "react-native-keyboard-controller";

import { Ionicons } from "@expo/vector-icons";

import { COLORS } from "@/constants/colors";

import AuthContainer from "@/components/auth/AuthContainer";
import Input from "@/components/Input";
import SubmitButton from "@/components/UI/SubmitButton";

const SignupScreen = () => {
  const inputChangehandler = (inputName: string, inputValue: string) => {
    console.log("inputName ", inputName);
    console.log("inputValue ", inputValue);
  };

  return (
    <AuthContainer>
      <KeyboardAwareScrollView
        bottomOffset={100}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={styles.content}
      >
        <View style={styles.form}>
          <Input
            label="First Name"
            onChangeText={(text) => inputChangehandler("firstName", text)}
            icon={
              <Ionicons
                name="person-outline"
                size={20}
                color={COLORS["grey"]}
              />
            }
          />
          <Input
            label="Last Name"
            onChangeText={(text) => inputChangehandler("lastName", text)}
            icon={
              <Ionicons
                name="person-outline"
                size={20}
                color={COLORS["grey"]}
              />
            }
          />
          <Input
            label="Email"
            onChangeText={(text) => inputChangehandler("email", text)}
            icon={
              <Ionicons name="mail-outline" size={20} color={COLORS["grey"]} />
            }
          />
          <Input
            label="password"
            onChangeText={(text) => inputChangehandler("password", text)}
            secureTextEntry
            icon={
              <Ionicons
                name="lock-open-outline"
                size={20}
                color={COLORS["grey"]}
              />
            }
          />

          <View style={{ marginTop: 20, gap: 8 }}>
            <SubmitButton
              label="Submit"
              onPress={() => console.log("Submit Button Clicked")}
            />
            <Text style={styles.footerText}>
              Already have an account?{" "}
              <Link href="/signin" style={styles.link}>
                Sign in
              </Link>
            </Text>
          </View>
        </View>
      </KeyboardAwareScrollView>
    </AuthContainer>
  );
};

export default SignupScreen;

const styles = StyleSheet.create({
  content: {},
  form: {},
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
