import { User } from "firebase/auth";
import {
  child,
  endAt,
  get,
  getDatabase,
  orderByChild,
  query,
  ref,
  startAt,
} from "firebase/database";

import { db } from "@/lib/firebase";

import "react-hook-form";

export const getUser = async (userId: string): Promise<User | null> => {
  const snapshot = await get(ref(getDatabase(), `users/${userId}`));
  return snapshot.exists() ? (snapshot.val() as User) : null;
};

export const searchUser = async (searchTerm: string) => {
  const queryTerm = searchTerm.toLowerCase().trim();

  try {
    const dbRef = ref(db);
    const userRef = child(dbRef, "users");

    const queryRef = query(
      userRef,
      orderByChild("fullName"),
      startAt(queryTerm),
      endAt(queryTerm + "\uf9ff"),
    );

    const snapshot = await get(queryRef);

    if (snapshot.exists()) {
      return snapshot.val();
    }

    return [];
  } catch (error) {
    console.log(error);
  }
};
