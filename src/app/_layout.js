
import { Stack } from "expo-router";
import { useEffect, useState } from "react";
import { useFonts } from "expo-font";

import {
  SchibstedGrotesk_700Bold,
  SchibstedGrotesk_800ExtraBold,
  SchibstedGrotesk_500Medium,
} from "@expo-google-fonts/schibsted-grotesk";

import {
  Newsreader_400Regular,
  Newsreader_400Regular_Italic,
} from "@expo-google-fonts/newsreader";

import { ConvexProvider, ConvexReactClient } from "convex/react";
import { getItem, setItem } from "../utils/storage";
// console.log("Convex URL:", process.env.EXPO_PUBLIC_CONVEX_URL);

const convex = new ConvexReactClient(
  process.env.EXPO_PUBLIC_CONVEX_URL
);

const Layout = () => {
  const [theme, setTheme] = useState("light");

  const [fontsLoaded] = useFonts({
    SchibstedGrotesk_700Bold,
    SchibstedGrotesk_800ExtraBold,
    SchibstedGrotesk_500Medium,
    Newsreader_400Regular,
    Newsreader_400Regular_Italic,
  });

  useEffect(() => {
    const loadTheme = async () => {
      const storedTheme = await getItem("themeMode");

      if (storedTheme) {
        setTheme(storedTheme);
      }
    };

    loadTheme();
  }, []);

  if (!fontsLoaded) {
    return null;
  }

  return (
 <ConvexProvider client={convex}>
      <Stack
        screenOptions={{
          headerShown: false,
        }}
      >
        <Stack.Screen name="(tabs)" />
        <Stack.Screen name="article/[id]" />
      </Stack>
    </ConvexProvider>
  );
};

export default Layout;
