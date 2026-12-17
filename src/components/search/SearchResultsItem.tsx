import { Image, StyleSheet, Text, View } from "react-native";

import { Link } from "expo-router";

import { COLORS } from "@/constants/colors";
import { useChatUserStore } from "@/stores/useChatUserStore";

import UserImage from "@/assets/images/userImage.jpeg";

import { TUserProfile } from "@/types/User.type";

type Props = {
  profile: TUserProfile;
};

const SearchResultsItem = ({ profile }: Props) => {
  const setChatUser = useChatUserStore((state) => state.setChatUser);

  const { photoURL, fullName, about } = profile;

  return (
    <Link
      href={{
        pathname: "/chat/[id]",
        params: { id: profile.userId },
      }}
      onPress={() => setChatUser(profile)}
    >
      <View style={styles.container}>
        <Image
          source={photoURL ? { uri: photoURL } : UserImage}
          style={styles.profileImage}
        />
        <View>
          <Text style={styles.title} numberOfLines={1}>
            {fullName}
          </Text>
          <Text style={styles.subtitle} numberOfLines={1}>
            {about}
          </Text>
        </View>
      </View>
    </Link>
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
