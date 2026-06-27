import "./global.css";

import { DarkTheme, ThemeProvider } from "@react-navigation/native";
import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import * as SystemUI from "expo-system-ui";
import React from "react";

// Important: fixes white flash from native/root background
SystemUI.setBackgroundColorAsync("#09090b");

const AppDarkTheme = {
  ...DarkTheme,
  colors: {
    ...DarkTheme.colors,
    background: "#09090b",
    card: "#09090b",
    text: "#ffffff",
    border: "#18181b",
    notification: "#ffffff",
    primary: "#ffffff",
  },
};

export default function RootLayout() {
  return (
    <ThemeProvider value={AppDarkTheme}>
      <StatusBar style="light" backgroundColor="#09090b" />

      <Stack
        screenOptions={{
          headerShown: true,

          // Prevents white background behind screen transitions
          contentStyle: {
            backgroundColor: "#09090b",
          },

          // Smoother Android transition
          animation: "slide_from_right",

          headerStyle: {
            backgroundColor: "#09090b",
          },
          headerTintColor: "#ffffff",
          headerTitleStyle: {
            fontWeight: "700",
          },
          headerTitleAlign: "center",
          headerShadowVisible: false,
        }}
      >
        <Stack.Screen
          name="index"
          options={{
            title: "Home",
          }}
        />

        <Stack.Screen
          name="about"
          options={{
            title: "About",
          }}
        />
      </Stack>
    </ThemeProvider>
  );
}