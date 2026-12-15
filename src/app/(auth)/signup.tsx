import { useEffect } from "react";
import { StyleSheet, Text, View } from "react-native";

import { Link } from "expo-router";

import { FirebaseError } from "firebase/app";
import { Controller, useForm } from "react-hook-form";
import { KeyboardAwareScrollView } from "react-native-keyboard-controller";

import { Ionicons } from "@expo/vector-icons";
import { zodResolver } from "@hookform/resolvers/zod";

import { COLORS } from "@/constants/colors";
import { useAuthStore } from "@/stores/useAuthStore";
import { getAuthError } from "@/utils/authErrors";

import AuthContainer from "@/components/auth/AuthContainer";
import AuthFooter from "@/components/auth/AuthFooter";
import Input from "@/components/Input";
import SubmitButton from "@/components/UI/SubmitButton";

import { signup } from "@/services/auth";

import {
  signupDefaultValues,
  SignupFormData,
  signupSchema,
} from "@/schemas/signupSchema";

const SignupScreen = () => {
  const setUser = useAuthStore((state) => state.setUser);

  const {
    control,
    handleSubmit,
    formState: { isValid, isSubmitting, errors },
    setError,
  } = useForm<SignupFormData>({
    resolver: zodResolver(signupSchema),
    defaultValues: signupDefaultValues,
  });

  const onSubmit = async (data: SignupFormData) => {
    try {
      const user = await signup(data.email, data.password);

      setUser({
        uid: user.uid,
        email: user.email,
        displayName: user.displayName,
        photoURL: user.photoURL,
      });
    } catch (error) {
      const { field, message } = getAuthError(error);
      setError(field, { message });
    }
  };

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
          {errors.root && (
            <Text style={{ color: "red", textAlign: "center" }}>
              {errors.root.message}
            </Text>
          )}
          <AuthFooter
            onSubmit={handleSubmit(onSubmit)}
            disabled={!isValid}
            isSubmitting={isSubmitting}
            question="Already have an account?"
            linkText="Sign in"
            href="/signin"
          />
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
