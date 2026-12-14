import { Image, StyleSheet, View } from "react-native";

import { Stack } from "expo-router";

import { SafeAreaView } from "react-native-safe-area-context";

import LogoImage from "@/assets/images/logo.png";

const AuthLayout = () => {
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#fff" }}>
      <View style={styles.imageContainer}>
        <Image style={styles.image} source={LogoImage} resizeMode="contain" />
      </View>
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="signup" />
        <Stack.Screen name="signin" />
        <Stack.Screen name="forget-password" />
      </Stack>
    </SafeAreaView>
  );
};

export default AuthLayout;

const styles = StyleSheet.create({
  imageContainer: {
    justifyContent: "center",
    alignItems: "center",
  },
  image: {
    width: "50%",
  },
});
