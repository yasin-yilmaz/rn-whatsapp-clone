import React from "react";
import { Image, StyleSheet, Text, View } from "react-native";

import {
  FontAwesome,
  FontAwesome5,
  FontAwesome6,
  Ionicons,
} from "@expo/vector-icons";

import { COLORS } from "@/constants/colors";

import UserImage from "@/assets/images/userImage.jpeg";

type Props = {
  size: number;
};

const ProfileImage = ({ size }: Props) => {
  return (
    <View>
      <Image
        source={UserImage}
        style={[styles.profilePhoto, { width: size, height: size }]}
      />
      <View style={styles.editIcon}>
        <FontAwesome name="pencil" size={16} />
      </View>
    </View>
  );
};

export default ProfileImage;

const styles = StyleSheet.create({
  profilePhoto: {
    borderRadius: 50,
    borderColor: COLORS["grey"],
    borderWidth: 1,
  },
  editIcon: {
    position: "absolute",
    right: 0,
    bottom: -5,
    backgroundColor: COLORS["lightgrey"],
    borderRadius: 20,
    padding: 8,
  },
});
