import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  Image,
  StyleSheet,
  View,
} from "react-native";

import { FontAwesome } from "@expo/vector-icons";

import { COLORS } from "@/constants/colors";
import { useAuthStore } from "@/stores/useAuthStore";
import { pickImageLauncher } from "@/utils/pickImageLauncher";

import Button from "@/components/UI/Button";
import UserImage from "@/assets/images/userImage.jpeg";

import { updateUserData } from "@/services/auth";
import { uploadImage } from "@/services/uploadImage";

type Props = {
  size: number;
  uri?: string | null;
  onChange: (url: string) => void;
  onUploadingChange: (isUploading: boolean) => void;
  showEdit: boolean;
};

const ProfileImage = ({ size, uri, onChange, onUploadingChange }: Props) => {
  const [localUri, setLocalUri] = useState<string>();
  const [isUploading, setIsUploading] = useState(false);

  const pickImageHandler = async () => {
    if (isUploading) return;

    try {
      const result = await pickImageLauncher();
      if (!result || result.canceled) return;

      const selected = result.assets[0].uri;
      setLocalUri(selected);
      setIsUploading(true);

      onChange(await uploadImage(selected));
    } catch (error) {
      console.error("Fotoğraf yüklenemedi:", error);
      Alert.alert("Hata", "Fotoğraf yüklenemedi, tekrar dene.");
    } finally {
      setLocalUri(undefined);
      setIsUploading(false);
    }
  };

  const source = localUri ?? uri;

  return (
    <Button onPress={pickImageHandler}>
      {isUploading ? (
        <View
          style={[
            styles.profilePhoto,
            styles.loading,
            { width: size, height: size },
          ]}
        >
          <ActivityIndicator size="large" />
        </View>
      ) : (
        <Image
          source={uri ? { uri } : UserImage}
          style={[styles.profilePhoto, { width: size, height: size }]}
        />
      )}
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
  loading: {
    alignItems: "center",
    justifyContent: "center",
  },
});
