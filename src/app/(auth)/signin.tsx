import { useEffect } from "react";
import { Alert, StyleSheet, Text, View } from "react-native";

import { Link } from "expo-router";

import { FirebaseError } from "firebase/app";
import { signInWithEmailAndPassword } from "firebase/auth";
import { Controller, useForm } from "react-hook-form";
import { KeyboardAwareScrollView } from "react-native-keyboard-controller";

import { Ionicons } from "@expo/vector-icons";
import { zodResolver } from "@hookform/resolvers/zod";

import { app, auth } from "@/lib/firebase";
import { COLORS } from "@/constants/colors";
import { getAuthError } from "@/utils/authErrors";

import AuthContainer from "@/components/auth/AuthContainer";
import AuthFooter from "@/components/auth/AuthFooter";
import Input from "@/components/form/Input";
import SubmitButton from "@/components/UI/SubmitButton";

import {
  signinFormData,
  signinSchema,
  singinDefaultValues,
} from "@/schemas/signinSchema";

const SigninScreen = () => {
  const {
    control,
    handleSubmit,
    formState: { isValid, isSubmitting, errors },
    setError,
    clearErrors,
  } = useForm<signinFormData>({
    resolver: zodResolver(signinSchema),
    defaultValues: singinDefaultValues,
  });

  const onSubmit = async ({ email, password }: signinFormData) => {
    try {
      await signInWithEmailAndPassword(auth, email.trim(), password);
    } catch (error) {
      console.log(error);

      const { field, message } = getAuthError(error);
      setError(field, { message });
    }
  };

  return (
    <AuthContainer style={{ paddingTop: 20 }}>
      <KeyboardAwareScrollView
        bottomOffset={130}
        keyboardShouldPersistTaps="handled"
      >
        <View style={{ marginTop: 50 }}>
          <Controller
            control={control}
            name="email"
            render={({ field: { value, onChange }, fieldState: { error } }) => {
              return (
                <Input
                  label="Email"
                  value={value}
                  onChangeText={(text) => {
                    onChange(text);
                    clearErrors("root");
                  }}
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
                  onChangeText={(text) => {
                    onChange(text);
                    clearErrors("root");
                  }}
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
            question="Don't have an account?"
            linkText="Sign up"
            href="/signup"
          />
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
