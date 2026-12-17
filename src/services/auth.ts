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
  update,
} from "firebase/database";

import { auth } from "@/lib/firebase";

import { SettingsFormData } from "@/schemas/settingsSchema";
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

export const updateUserData = async (
  userId: string,
  updatedData: Partial<SettingsFormData> & { photoURL?: string | null },
) => {
  const fullName = `${updatedData.firstName} ${updatedData.lastName}`;

  const dbRef = ref(getDatabase());
  const childRef = child(dbRef, `users/${userId}`);
  await update(childRef, { ...updatedData, fullName });
};
