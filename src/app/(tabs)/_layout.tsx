import { useEffect } from "react";

import { Tabs } from "expo-router";

import { Ionicons } from "@expo/vector-icons";

import { useAuthStore } from "@/stores/useAuthStore";

import { Loading } from "@/components/Loading";

const Tabslayout = () => {
  const uid = useAuthStore((s) => s.user?.uid);
  const subscribe = useAuthStore((s) => s.subscribe);
  const isLoading = useAuthStore((s) => s.isLoading);

  console.log(uid);

  useEffect(() => {
    if (!uid) return;
    subscribe(uid);
  }, [uid, subscribe]);

  if (isLoading) return <Loading />;

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarShowLabel: false,
        tabBarIconStyle: {
          marginTop: 12,
        },
        headerTitle: "",
        headerShadowVisible: false,
      }}
    >
      <Tabs.Screen
        name="(home)"
        options={{
          title: "Home",
          tabBarIcon: ({ size, color, focused }) => (
            <Ionicons
              name={focused ? "chatbubble" : "chatbubble-outline"}
              color={color as string}
              size={size + 2}
            />
          ),
        }}
      />

      <Tabs.Screen
        name="settings"
        options={{
          title: "Settings",
          tabBarIcon: ({ size, color, focused }) => (
            <Ionicons
              name={focused ? "settings" : "settings-outline"}
              color={color as string}
              size={size + 2}
            />
          ),
          headerShown: true,
        }}
      />
    </Tabs>
  );
};

export default Tabslayout;
