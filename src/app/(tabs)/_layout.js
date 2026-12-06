import { Tabs } from 'expo-router'
import { Feather } from '@expo/vector-icons'
import useTheme from '../../store/useTheme'
import { FONTS } from '../../utils/fonts'
import { getItem } from '../../utils/storage';
import { useFonts } from 'expo-font'
import {
  SchibstedGrotesk_700Bold,
  SchibstedGrotesk_800ExtraBold,
  SchibstedGrotesk_500Medium,
} from '@expo-google-fonts/schibsted-grotesk'
import {
  Newsreader_400Regular,
  Newsreader_400Regular_Italic,
} from '@expo-google-fonts/newsreader'
import { useEffect } from 'react'

import { ConvexProvider, ConvexReactClient } from "convex/react";
console.log(
  'Convex URL:',
  process.env.EXPO_PUBLIC_CONVEX_URL
);
const convex = new ConvexReactClient(process.env.EXPO_PUBLIC_CONVEX_URL);


export default function TabsLayout() {
  const { colors,setTheme } = useTheme()
useEffect(()=>{
  const LoadTheme=async()=>{
    const storedTheme=await getItem('themeMode');
    if(storedTheme){
      setTheme(storedTheme)
    }else{
     return null; 
    }
  }
  LoadTheme();
},[])
  const [fontsLoaded] = useFonts({
    SchibstedGrotesk_700Bold,
    SchibstedGrotesk_800ExtraBold,
    SchibstedGrotesk_500Medium,
    Newsreader_400Regular,
    Newsreader_400Regular_Italic,
  })

  if (!fontsLoaded) {
    return null
  }
  return (
      <ConvexProvider client={convex}>
    <Tabs
      screenOptions={{
        headerShown: false,

        tabBarActiveTintColor: colors.ink,
        tabBarInactiveTintColor: colors.faint,

        tabBarStyle: {
          backgroundColor: colors.surface,
          borderTopColor: colors.rule,
          borderTopWidth: 1,
          elevation: 0,
        },

        tabBarLabelStyle: {
          fontFamily: FONTS.medium,
          fontSize: 10,
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'Home',
          tabBarIcon: ({ color, size }) => (
            <Feather name="home" size={size} color={color} />
          ),
        }}
      />

      <Tabs.Screen
        name="categories"
        options={{
          title: 'Categories',
          tabBarIcon: ({ color, size }) => (
            <Feather name="grid" size={size} color={color} />
          ),
        }}
      />

      <Tabs.Screen
        name="favorite"
        options={{
          title: 'Favorite',
          tabBarIcon: ({ color, size }) => (
            <Feather name="bookmark" size={size} color={color} />
          ),
        }}
      />

      <Tabs.Screen
        name="profile"
        options={{
          title: 'Profile',
          tabBarIcon: ({ color, size }) => (
            <Feather name="user" size={size} color={color} />
          ),
        }}
      />
    </Tabs>
    </ConvexProvider>
  )

}