import { FlatList, StyleSheet, Text } from "react-native";

import { COLORS } from "@/constants/colors";

import { Loading } from "../Loading";
import EmptyState from "./EmptyState";
import SearchResultsItem from "./SearchResultsItem";

import { TUserProfile } from "@/types/User.type";

type Props = {
  users?: Record<string, TUserProfile>;
  isLoading: boolean;
  hasError: boolean;
};

const SearchResults = ({ users, isLoading, hasError }: Props) => {
  if (isLoading) return <Loading />;

  if (hasError) {
    return (
      <EmptyState
        icon="exclamation-triangle"
        message="Search failed, try again"
      />
    );
  }

  if (!users) {
    return (
      <EmptyState icon="users" message="Enter a name to search for a user" />
    );
  }

  const usersList: TUserProfile[] = Object.values(users);

  return (
    <FlatList
      data={usersList}
      keyExtractor={(item) => item.userId}
      keyboardShouldPersistTaps="handled"
      renderItem={({ item }) => <SearchResultsItem profile={item} />}
      ListEmptyComponent={
        <EmptyState icon="question" message="No users found" />
      }
    />
  );
};

export default SearchResults;
