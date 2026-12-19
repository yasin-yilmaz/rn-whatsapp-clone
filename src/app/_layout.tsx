import { useEffect } from "react";

import { useFonts } from "expo-font";
import { Stack } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import { StatusBar } from "expo-status-bar";

import { onAuthStateChanged } from "firebase/auth";
import { child, off, onValue, ref } from "firebase/database";
import { KeyboardProvider } from "react-native-keyboard-controller";

import { auth, db } from "@/lib/firebase";
import { fonts } from "@/constants/fonts";
import { useAuthStore } from "@/stores/useAuthStore";

SplashScreen.preventAutoHideAsync();

const RootLayout = () => {
  console.log("root");

  const [fontsLoaded, fontError] = useFonts(fonts);

  const user = useAuthStore((state) => state.user);
  const authLoading = useAuthStore((state) => state.isLoading);
  const setUser = useAuthStore((state) => state.setUser);
  const setIsLoading = useAuthStore((state) => state.setIsLoading);
  const profile = useAuthStore((state) => state.profile);

  useEffect(() => {
    const dbRef = ref(db);
    const userChatsRef = child(dbRef, `userChats/${profile?.userId}`);
    const refs = [userChatsRef];
    onValue(userChatsRef, (snapshot) => {
      const chatIdsdata = snapshot.val() || {};
      const chatIds = Object.values(chatIdsdata);

      const chatsData = {};
      let chatFoundCount = 0;

      for (let i = 0; i < chatIds.length; i++) {
        const chatid = chatIds[i];
        const chatRef = child(dbRef, `chats/${chatid}`);
        refs.push(chatRef);

        onValue(chatRef, (snapshot) => {
          chatFoundCount++;

          const data = snapshot.val();

          if (data) {
            data.key = snapshot.key as string;
            chatsData[snapshot.key] = data;
          }
        });
      }
    });

    return () => {
      refs.forEach((ref) => off(ref));
    };
  }, []);

  useEffect(
    () =>
      onAuthStateChanged(auth, (firebaseUser) => {
        setUser(
          firebaseUser
            ? {
                uid: firebaseUser.uid,
                email: firebaseUser.email,
                displayName: firebaseUser.displayName,
                photoURL: firebaseUser.photoURL,
              }
            : null,
        );
        setIsLoading(false);
      }),
    [setUser, setIsLoading],
  );

  const isReady = (fontsLoaded || !!fontError) && !authLoading;

  useEffect(() => {
    if (isReady) {
      SplashScreen.hideAsync();
    }
  }, [isReady]);

  if (!isReady) {
    return null;
  }

  const isAuthenticated = !!user;

  return (
    <>
      <StatusBar style="dark" />
      <KeyboardProvider>
        <Stack screenOptions={{ headerShown: false }}>
          <Stack.Protected guard={isAuthenticated}>
            <Stack.Screen name="(tabs)" />
            <Stack.Screen name="chat" />
          </Stack.Protected>

          <Stack.Protected guard={!isAuthenticated}>
            <Stack.Screen name="(auth)" />
          </Stack.Protected>
        </Stack>
      </KeyboardProvider>
    </>
  );
};

export default RootLayout;
