import {
  Image,
  StyleSheet,
  Text,
  TouchableWithoutFeedback,
  View,
} from "react-native";

import { COLORS } from "@/constants/colors";

import UserImage from "@/assets/images/userImage.jpeg";

import ProfileImage from "../settings/ProfileImage";

import { TUserProfile } from "@/types/User.type";

type Props = {
  profile: TUserProfile;
};

const SearchResultsItem = ({ profile }: Props) => {
  const { photoURL } = profile;

  return (
    <TouchableWithoutFeedback>
      <View style={styles.container}>
        <Image
          source={photoURL ? { uri: photoURL } : UserImage}
          style={styles.profileImage}
        />
        <View style={styles.textContainer}>
          <Text style={styles.title} numberOfLines={1}>
            {profile.fullName}
          </Text>
          <Text style={styles.subtitle} numberOfLines={1}>
            {profile.about}
          </Text>
        </View>
      </View>
    </TouchableWithoutFeedback>
  );
};

export default SearchResultsItem;

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    gap: 16,
    paddingVertical: 8,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: COLORS["extra-lightgrey"],
    alignItems: "center",
    minHeight: 50,
  },
  textContainer: {},
  title: {
    fontFamily: "Roboto-Medium",
    fontSize: 16,
    letterSpacing: 0.3,
    color: COLORS["text-primary"],
  },
  subtitle: {
    fontFamily: "Roboto-Regular",
    letterSpacing: 0.3,
    color: COLORS["grey"],
  },
  profileImage: {
    width: 40,
    height: 40,
    borderWidth: 1,
    borderColor: COLORS["lightgrey"],
    borderRadius: "100%",
  },
});
