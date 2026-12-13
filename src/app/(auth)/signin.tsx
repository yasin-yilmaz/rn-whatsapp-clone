import React from "react";
import { StyleSheet, Text, View } from "react-native";

import { Link } from "expo-router";

const SigninScreen = () => {
  return (
    <View>
      <Text>SigninScreen</Text>
      <Link href="/signup">Signup</Link>
      <Link href="/forget-password">forget password</Link>
    </View>
  );
};

export default SigninScreen;
