import {
  createUserWithEmailAndPassword,
  deleteUser,
  signInWithEmailAndPassword,
  signOut,
  updateProfile,
} from "firebase/auth";
import {
  child,
  get,
  getDatabase,
  ref,
  serverTimestamp,
  set,
} from "firebase/database";

import { auth } from "@/lib/firebase";

import { SignupFormData } from "@/schemas/signupSchema";

type NewUser = Omit<SignupFormData, "password"> & {
  userId: string;
};

type User = NewUser & {
  fullName: string;
  signupDate: number;
};

const createUser = ({ firstName, lastName, email, userId }: NewUser) =>
  set(ref(getDatabase(), `users/${userId}`), {
    firstName,
    lastName,
    fullName: `${firstName} ${lastName}`.toLowerCase(),
    email,
    userId,
    signupDate: serverTimestamp(),
  });

export const getUser = async (userId: string): Promise<User | null> => {
  const snapshot = await get(ref(getDatabase(), `users/${userId}`));
  return snapshot.exists() ? (snapshot.val() as User) : null;
};

export const signup = async ({ password, ...data }: SignupFormData) => {
  const { user } = await createUserWithEmailAndPassword(
    auth,
    data.email,
    password,
  );

  try {
    await updateProfile(user, {
      displayName: `${data.firstName} ${data.lastName}`,
    });
    await createUser({ ...data, userId: user.uid });
  } catch (error) {
    await deleteUser(user).catch(console.error);
    throw error;
  }

  return user;
};

export const login = async (email: string, password: string) => {
  const { user } = await signInWithEmailAndPassword(auth, email, password);

  return user;
};

export const logout = async () => {
  await signOut(auth);
};
