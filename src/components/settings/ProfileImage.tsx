import { useEffect, useState } from "react";
import { Alert, Image, StyleSheet, View } from "react-native";

import { FontAwesome } from "@expo/vector-icons";

import { COLORS } from "@/constants/colors";
import { pickImageLauncher } from "@/utils/pickImageLauncher";

import Button from "@/components/UI/Button";
import UserImage from "@/assets/images/userImage.jpeg";

type Props = {
  size: number;
};

const ProfileImage = ({ size }: Props) => {
  const [image, setImage] = useState<string | null>(null);

  const pickImageHandler = async () => {
    const result = await pickImageLauncher();

    if (!result) {
      return;
    }

    if (!result.canceled) {
      setImage(result.assets[0].uri);
    }
  };

  useEffect(() => {
    console.log("selected Image: ", image);
  }, [image]);

  return (
    <Button onPress={pickImageHandler}>
      <Image
        source={image ? { uri: image } : UserImage}
        style={[styles.profilePhoto, { width: size, height: size }]}
      />
      <View style={styles.editIcon}>
        <FontAwesome name="pencil" size={16} />
      </View>
    </Button>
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
