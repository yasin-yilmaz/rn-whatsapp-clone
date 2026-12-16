import { PropsWithChildren } from "react";
import { Image, StyleSheet, View, ViewStyle } from "react-native";

import LogoImage from "@/assets/images/logo.png";

import Hero from "./Hero";

type Props = PropsWithChildren & {
  style?: ViewStyle;
};

const AuthContainer = ({ children, style }: Props) => {
  return (
    <View style={[styles.container, style]}>
      {/* <Image style={styles.logo} source={LogoImage} resizeMode="contain" /> */}
      <Hero />
      {children}
    </View>
  );
};

export default AuthContainer;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 20,
    backgroundColor: "#fff",
  },
  logo: {
    width: "50%",
    height: undefined,
    aspectRatio: 1,
    alignSelf: "center",
  },
});
