// navigation/BottomTabs.tsx
import React from "react";
import { Image, Platform } from "react-native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { imagesAndIcons } from "../constants/imagesAndIcons"; // adjust path

import HomeScreen from "../screens/home";
import Guests from "../screens/guests";
import UtilitiesScreen from "../screens/utilities";

type TabParamList = {
  Home: undefined;
  Guests: undefined;
  Utilities: undefined;
};

const Tab = createBottomTabNavigator<TabParamList>();

export default function BottomTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarShowLabel: true,
        tabBarActiveTintColor: "#F24A00",
        tabBarInactiveTintColor: "#C0C1CA",
        tabBarLabelStyle: { fontSize: 12, marginTop: 2 },
        tabBarStyle: {
          height: Platform.OS === "ios" ? 80 : 64,
          paddingTop: Platform.OS === "ios" ? 10 : 6,
          paddingBottom: Platform.OS === "ios" ? 22 : 10,
          borderTopWidth: 0,
          backgroundColor: "#fff",
          // shadow for iOS
          shadowColor: "#000",
          shadowOffset: { width: 0, height: -2 },
          shadowOpacity: 0.08,
          shadowRadius: 6,
          // shadow for Android
          elevation: 8,
        },
        tabBarIcon: ({ focused, color, size }) => {
          let iconSource: any = null;

          if (route.name === "Home") {
            iconSource = imagesAndIcons.home;
          } else if (route.name === "Guests") {
            iconSource = imagesAndIcons.people;
          } else if (route.name === "Utilities") {
            iconSource = imagesAndIcons.key;
          }

          return (
            <Image
              source={iconSource}
              style={{
                width: size ?? 22,
                height: size ?? 22,
                tintColor: color,
                resizeMode: "contain",
              }}
            />
          );
        },
      })}
    >
      <Tab.Screen
        name="Home"
        component={HomeScreen}
        options={{ tabBarLabel: "Home" }}
      />
      <Tab.Screen
        name="Guests"
        component={Guests}
        options={{ tabBarLabel: "Guests" }}
      />
      <Tab.Screen
        name="Utilities"
        component={UtilitiesScreen}
        options={{ tabBarLabel: "Utilities" }}
      />
    </Tab.Navigator>
  );
}
