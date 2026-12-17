import { useEffect, useState } from "react";
import { FlatList, StyleSheet, Text, TextInput, View } from "react-native";

import { FontAwesome } from "@expo/vector-icons";

import { COLORS } from "@/constants/colors";

import SearchResults from "@/components/search/SearchResults";
import PageContainer from "@/components/UI/PageContainer";
import { useDebounce } from "@/hooks/useDebounce";

import { searchUser } from "@/services/user.service";

import { TUserProfile } from "@/types/User.type";

// Yolu searchUser'ın bulunduğu dosyaya göre düzelt

const NewChatScreen = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [users, setUsers] = useState<Record<string, TUserProfile> | undefined>(
    undefined,
  );
  const [hasError, setHasError] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");

  const debouncedSearch = useDebounce(searchTerm, 500);

  useEffect(() => {
    let ignore = false;
    setHasError(false);

    if (!debouncedSearch.trim()) {
      setUsers(undefined);
      setIsLoading(false);
      return;
    }

    const runSearch = async () => {
      setIsLoading(true);
      const result = await searchUser(debouncedSearch);
      if (ignore) return;

      setHasError(result === undefined);
      setUsers(result as Record<string, TUserProfile> | undefined);
      setIsLoading(false);
    };

    runSearch();

    return () => {
      ignore = true;
    };
  }, [debouncedSearch]);

  return (
    <PageContainer>
      <View style={styles.searchContainer}>
        <FontAwesome name="search" size={15} color={COLORS["lightgrey"]} />
        <TextInput
          placeholder="Search..."
          style={styles.searchBox}
          onChangeText={setSearchTerm}
          autoCapitalize="none"
          autoCorrect={false}
        />
      </View>
      <SearchResults users={users} isLoading={isLoading} hasError={hasError} />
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
});
