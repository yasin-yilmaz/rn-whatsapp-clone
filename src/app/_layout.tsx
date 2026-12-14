import { useEffect } from "react";
import { StyleSheet } from "react-native";

import { useFonts } from "expo-font";
import { Stack, Tabs } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import { StatusBar } from "expo-status-bar";

import { KeyboardProvider } from "react-native-keyboard-controller";

import { Ionicons } from "@expo/vector-icons";

import { fonts } from "@/constants/fonts";

SplashScreen.preventAutoHideAsync();

const isAuthenticated = true;

const RootLayout = () => {
  const [fontsLoaded, fontError] = useFonts(fonts);

  useEffect(() => {
    const initializeApp = async () => {
      if (fontsLoaded || fontError) {
        await SplashScreen.hideAsync();
      }
    };
    initializeApp();
  }, [fontsLoaded, fontError]);

  if (!fontsLoaded) {
    return null;
  }

  return (
    <>
      <StatusBar style="auto" />
      <KeyboardProvider>
        <Stack screenOptions={{ headerShown: false }}>
          <Stack.Protected guard={isAuthenticated}>
            <Stack.Screen name="(tabs)" />
          </Stack.Protected>
          <Stack.Protected guard={!isAuthenticated}>
            <Stack.Screen name="(auth)" />
          </Stack.Protected>
        </Stack>
      </KeyboardProvider>
    </>
  );
};

export default RootLayout;

const styles = StyleSheet.create({
  tabBarIconStyle: {
    marginTop: 2,
  },
});
