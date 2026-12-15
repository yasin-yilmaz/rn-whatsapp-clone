import { StyleSheet, Text, View } from "react-native";

import { Link } from "expo-router";

import { Controller, useForm } from "react-hook-form";
import { KeyboardAwareScrollView } from "react-native-keyboard-controller";

import { Ionicons } from "@expo/vector-icons";
import { zodResolver } from "@hookform/resolvers/zod";

import { app } from "@/lib/firebase";
import { COLORS } from "@/constants/colors";

import AuthContainer from "@/components/auth/AuthContainer";
import Input from "@/components/Input";
import SubmitButton from "@/components/UI/SubmitButton";

import { signinFormData, signinSchema } from "@/schemas/signinSchema";

const SigninScreen = () => {
  const {
    control,
    handleSubmit,
    formState: { isValid },
  } = useForm<signinFormData>({
    resolver: zodResolver(signinSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const onSubmit = (data: signinFormData) => {
    console.log("Signin Form Data:", data);
  };

  console.log(app);

  return (
    <AuthContainer style={{ paddingTop: 20 }}>
      <KeyboardAwareScrollView
        bottomOffset={130}
        keyboardShouldPersistTaps="handled"
      >
        <View>
          <Controller
            control={control}
            name="email"
            render={({ field: { value, onChange }, fieldState: { error } }) => {
              return (
                <Input
                  label="Email"
                  value={value}
                  onChangeText={onChange}
                  errorText={error?.message}
                  keyboardType="email-address"
                  icon={
                    <Ionicons
                      name="mail-outline"
                      size={20}
                      color={COLORS.grey}
                    />
                  }
                />
              );
            }}
          />
          <Controller
            control={control}
            name="password"
            render={({ field: { value, onChange }, fieldState: { error } }) => {
              return (
                <Input
                  label="Password"
                  value={value}
                  onChangeText={onChange}
                  errorText={error?.message}
                  secureTextEntry
                  icon={
                    <Ionicons
                      name="lock-open-outline"
                      size={20}
                      color={COLORS.grey}
                    />
                  }
                />
              );
            }}
          />
          <View style={{ marginTop: 20, gap: 8 }}>
            <SubmitButton
              disabled={!isValid}
              label="Submit"
              onPress={handleSubmit(onSubmit)}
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
