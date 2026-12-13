import { Tabs } from "expo-router";

import { Ionicons } from "@expo/vector-icons";

const Tabslayout = () => {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarShowLabel: false,
        tabBarActiveTintColor: "#A78BFA",
        tabBarInactiveTintColor: "#85899B",
        tabBarIconStyle: {
          marginTop: 12,
        },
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
        }}
      />
    </Tabs>
  );
};

export default Tabslayout;
