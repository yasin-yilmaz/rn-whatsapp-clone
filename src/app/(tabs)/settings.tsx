import { StyleSheet, Text, View } from "react-native";

import { Controller, useForm } from "react-hook-form";

import { Ionicons } from "@expo/vector-icons";
import { zodResolver } from "@hookform/resolvers/zod";

import { COLORS } from "@/constants/colors";
import { useAuthStore } from "@/stores/useAuthStore";

import Input from "@/components/form/Input";
import PageContainer from "@/components/UI/PageContainer";
import PageTitle from "@/components/UI/PageTitle";

import { SettingsFormData, settingsSchema } from "@/schemas/settingsSchema";

const SettingsScreen = () => {
  const user = useAuthStore((state) => state.user);
  const profile = useAuthStore((state) => state.profile);

  console.log(profile);

  const {
    control,
    handleSubmit,
    formState: { isValid, isSubmitting, errors },
    setError,
  } = useForm<SettingsFormData>({
    mode: "onChange",
    resolver: zodResolver(settingsSchema),
    defaultValues: {
      ...profile,
    },
  });

  return (
    <PageContainer>
      <PageTitle title="Settings" />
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
                <Ionicons name="person-outline" size={20} color={COLORS.grey} />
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
                <Ionicons name="person-outline" size={20} color={COLORS.grey} />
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
                  <Ionicons name="mail-outline" size={20} color={COLORS.grey} />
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
      </View>
    </PageContainer>
  );
};

export default SettingsScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
