import { useEffect } from "react";
import { StyleSheet, Text, View } from "react-native";

import { Link } from "expo-router";

import { Controller, useForm } from "react-hook-form";
import { KeyboardAwareScrollView } from "react-native-keyboard-controller";

import { Ionicons } from "@expo/vector-icons";
import { zodResolver } from "@hookform/resolvers/zod";

import { COLORS } from "@/constants/colors";
import { useAuthStore } from "@/stores/useAuthStore";

import AuthContainer from "@/components/auth/AuthContainer";
import Input from "@/components/Input";
import SubmitButton from "@/components/UI/SubmitButton";

import { signup } from "@/services/auth";

import { SignupFormData, signupSchema } from "@/schemas/signupSchema";

const SignupScreen = () => {
  const setUser = useAuthStore((state) => state.setUser);
  const user = useAuthStore((state) => state.user);

  const {
    control,
    handleSubmit,
    formState: { isValid },
  } = useForm<SignupFormData>({
    resolver: zodResolver(signupSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      password: "",
    },
  });

  const onSubmit = async (data: SignupFormData) => {
    try {
      const user = await signup(data.email, data.password);

      console.log("Registered user:", user.uid);
      setUser({
        uid: user.uid,
        email: user.email,
        displayName: user.displayName,
        photoURL: user.photoURL,
      });
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    console.log(user);
  }, [user]);

  return (
    <AuthContainer>
      <KeyboardAwareScrollView
        bottomOffset={100}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={styles.content}
      >
        <View style={styles.form}>
          <Controller
            control={control}
            name="firstName"
            render={({ field: { value, onChange }, fieldState: { error } }) => (
              <Input
                label="First Name"
                value={value}
                onChangeText={onChange}
                errorText={error?.message}
                icon={
                  <Ionicons
                    name="person-outline"
                    size={20}
                    color={COLORS.grey}
                  />
                }
              />
            )}
          />
          <Controller
            control={control}
            name="lastName"
            render={({ field: { value, onChange }, fieldState: { error } }) => (
              <Input
                label="Last Name"
                value={value}
                onChangeText={onChange}
                errorText={error?.message}
                icon={
                  <Ionicons
                    name="person-outline"
                    size={20}
                    color={COLORS.grey}
                  />
                }
              />
            )}
          />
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
