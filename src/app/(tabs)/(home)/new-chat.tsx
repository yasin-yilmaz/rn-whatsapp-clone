import { useState } from "react";
import { StyleSheet, Text, TextInput, View } from "react-native";

import { FontAwesome } from "@expo/vector-icons";

import { COLORS } from "@/constants/colors";
import { commonStyles } from "@/constants/styles";

import PageContainer from "@/components/UI/PageContainer";

const NewChatScreen = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [users, setUsers] = useState();
  const [noResultFound, setNoResultFound] = useState(false);

  return (
    <PageContainer>
      <View style={styles.searchContainer}>
        <FontAwesome name="search" size={15} color={COLORS["lightgrey"]} />
        <TextInput placeholder="Search..." style={styles.searchBox} />
      </View>
      {!isLoading && noResultFound && (
        <View style={[commonStyles.center, { gap: 20 }]}>
          <FontAwesome
            name="question"
            size={56}
            color={COLORS["lightgrey"]}
            style={styles.noResultIcon}
          />
          <Text style={styles.noResultText}>No users found</Text>
        </View>
      )}
      {!isLoading && !users && (
        <View style={[commonStyles.center, { gap: 20 }]}>
          <FontAwesome
            name="users"
            size={56}
            color={COLORS["lightgrey"]}
            style={styles.noResultIcon}
          />
          <Text style={styles.noResultText}>
            Enter a name to search for a user
          </Text>
        </View>
      )}
      <View></View>
    </PageContainer>
  );
};

export default NewChatScreen;

const styles = StyleSheet.create({
  searchContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: COLORS["extra-lightgrey"],
    marginVertical: 8,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
    gap: 4,
  },
  searchBox: {
    fontSize: 15,
    flex: 1,
  },
  noResultIcon: {
    // marginBottom: 20,
  },
  noResultText: {
    color: COLORS["text-primary"],
    fontFamily: "Roboto-Regular",
    letterSpacing: 0.3,
  },
});
