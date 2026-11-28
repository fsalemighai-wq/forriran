
import React, { useState } from "react";
import {
  DarkTheme,
  DefaultTheme,
  ThemeProvider,
  Stack,
} from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import { useColorScheme } from "react-native";

import { AnimatedSplashOverlay } from "@/components/animated-icon";

SplashScreen.preventAutoHideAsync();

const lightColors = {
  background: "#F8F7F2",
  surface: "#FFFFFF",
  primary: "#174B39",
  primaryLight: "#286B49",
  primarySoft: "#E8F2E9",
  text: "#254B39",
  textSecondary: "#829087",
  border: "#EAEDE8",
};

const darkColors = {
  background: "#101A16",
  surface: "#1B2922",
  primary: "#A8D5B8",
  primaryLight: "#75B58E",
  primarySoft: "#243D30",
  text: "#E2EEE5",
  textSecondary: "#A0B2A6",
  border: "#304239",
};

export default function RootLayout() {
  const systemColorScheme = useColorScheme();

  const [isDark, setIsDark] = useState(
    systemColorScheme === "dark"
  );

  const colors = isDark ? darkColors : lightColors;

  return (
    <ThemeProvider
      value={isDark ? DarkTheme : DefaultTheme}
    >
      <AnimatedSplashOverlay />

      <Stack
        screenOptions={{
          headerShown: false,
          contentStyle: {
            backgroundColor: colors.background,
          },
        }}
      >
        <Stack.Screen name="(tabs)" />
        <Stack.Screen name="nahal-omid" />
      </Stack>
    </ThemeProvider>
  );
}
