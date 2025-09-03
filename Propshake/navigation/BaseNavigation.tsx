// navigation/BaseNavigation.tsx
import React, { useState, useEffect } from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import AuthNavigation from "./AuthNavigation";
import DrawerNavigator from "./drawerTabNavigation";
import { navigationRef } from "./rootNavigation";

export type RootStackParamList = {
  Auth: undefined;
  HomeDrawer: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function BaseNavigation() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setTimeout(() => {
      setIsLoggedIn(false); // change to true if logged in
      setLoading(false);
    }, 1000);
  }, []);

  if (loading) return null;

  return (
    <NavigationContainer ref={navigationRef}>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Auth" component={AuthNavigation} />
        <Stack.Screen name="HomeDrawer" component={DrawerNavigator} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
