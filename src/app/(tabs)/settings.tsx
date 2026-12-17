import { useState } from "react";
import { Alert, ScrollView, StyleSheet, Text, View } from "react-native";

import { Controller, useForm } from "react-hook-form";
import { KeyboardAwareScrollView } from "react-native-keyboard-controller";

import { Ionicons } from "@expo/vector-icons";
import { zodResolver } from "@hookform/resolvers/zod";

import { COLORS } from "@/constants/colors";
import { useAuthStore } from "@/stores/useAuthStore";

import Input from "@/components/form/Input";
import ProfileImage from "@/components/settings/ProfileImage";
import PageContainer from "@/components/UI/PageContainer";
import PageTitle from "@/components/UI/PageTitle";
import SubmitButton from "@/components/UI/SubmitButton";

import { logout, updateUserData } from "@/services/auth";

import { SettingsFormData, settingsSchema } from "@/schemas/settingsSchema";

const SettingsScreen = () => {
  const profile = useAuthStore((state) => state.profile);

  const [isUploading, setIsUploading] = useState(false);

  const {
    control,
    handleSubmit,
    formState: { isValid, isSubmitting, isDirty },
    setError,
    reset,
  } = useForm<SettingsFormData>({
    mode: "onChange",
    resolver: zodResolver(settingsSchema),
    defaultValues: {
      ...profile,
    },
  });

  const saveHandler = async (data: SettingsFormData) => {
    if (!profile?.userId) return;

    try {
      await updateUserData(profile.userId, data);
      reset(data);
      Alert.alert("Sucess", "User Profile Updated Successfully");
    } catch (error) {
      console.error("Kullanıcı güncellenemedi:", error);

      const code = (error as { code?: string }).code;

      setError("root", {
        message:
          code === "PERMISSION_DENIED"
            ? "Bu işlem için yetkiniz yok."
            : "Bilgiler kaydedilemedi. Lütfen tekrar deneyin.",
      });
    }
  };

  console.log(profile);

  return (
    <PageContainer>
      <PageTitle title="Settings" />

      <KeyboardAwareScrollView
        bottomOffset={130}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.formContainer}
      >
        <View style={{ marginVertical: 16 }}>
          <Controller
            control={control}
            name="photoURL"
            render={({ field: { value, onChange } }) => (
              <ProfileImage
                size={80}
                uri={value}
                onChange={onChange}
                onUploadingChange={setIsUploading}
              />
            )}
          />
        </View>

        <View>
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
            name="about"
            render={({ field: { value, onChange }, fieldState: { error } }) => {
              return (
                <Input
                  label="About"
                  value={value}
                  onChangeText={onChange}
                  errorText={error?.message}
                  keyboardType="email-address"
                  icon={
                    <Ionicons
                      name="person-outline"
                      size={20}
                      color={COLORS.grey}
                    />
                  }
                  maxLength={255}
                />
              );
            }}
          />
          <View style={{ gap: 16 }}>
            <SubmitButton
              label="Update"
              disabled={!isValid || !isDirty || isUploading}
              isSubmiting={isSubmitting}
              onPress={handleSubmit(saveHandler)}
            />
            <SubmitButton
              label="Logout"
              onPress={logout}
              style={{ backgroundColor: COLORS["red"] }}
            />
          </View>
        </View>
      </KeyboardAwareScrollView>
    </PageContainer>
  );
};

export default SettingsScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  formContainer: {
    alignItems: "center",
  },
});
