import { StyleSheet } from "react-native";

import { Ionicons } from "@expo/vector-icons";

import { COLORS } from "@/constants/colors";

import AuthContainer from "@/components/auth/AuthContainer";
import Input from "@/components/Input";

const SignupScreen = () => {
  return (
    <AuthContainer style={{}}>
      <Input
        label="First Name"
        icon={
          <Ionicons name="person-outline" size={20} color={COLORS["grey"]} />
        }
      />
      <Input
        label="Last Name"
        icon={
          <Ionicons name="person-outline" size={20} color={COLORS["grey"]} />
        }
      />
      <Input
        label="Email"
        icon={<Ionicons name="mail-outline" size={20} color={COLORS["grey"]} />}
      />
      <Input
        label="password"
        icon={
          <Ionicons name="lock-open-outline" size={20} color={COLORS["grey"]} />
        }
        secureTextEntry
      />
    </AuthContainer>
  );
};

export default SignupScreen;
