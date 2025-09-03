// src/navigation/AppNavigator.tsx
import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

// Screens
import LoginScreen from "./screens/login";
import ForgotPinScreen from "./screens/auth/forgotPin";
import ResetPinScreen from "./screens/auth/resetYourPin";
import SuccessScreen from "./screens/auth/resetSuccessful";
import NewOtpScreen from "./screens/auth/newOtp";
import DrawerNavigator from "./drawerNavigation";
import ProfileUpdateScreen from "./screens/updateProfile";
import ChangePin from "./screens/changePin";

export type RootStackParamList = {
  Home: undefined;
  PhoneInput: undefined;
  Login: undefined;
  NewOtpScreen: undefined;
  ResetSuccessful: undefined;
  ResetPin: undefined;
  ForgotPin: undefined;
  HomeDrawer: undefined;
  BottomTabs: undefined;
  ProfileUpdate: undefined;
  ChangePin: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{
          headerShown: false, // Remove default header if using custom
        }}
      >
        <Stack.Screen name="Login" component={LoginScreen} />
        <Stack.Screen name="ForgotPin" component={ForgotPinScreen} />
        <Stack.Screen name="ResetPin" component={ResetPinScreen} />
        <Stack.Screen name="ResetSuccessful" component={SuccessScreen} />
        <Stack.Screen name="HomeDrawer" component={DrawerNavigator} />
        <Stack.Screen name="NewOtpScreen" component={NewOtpScreen} />
        <Stack.Screen name="ProfileUpdate" component={ProfileUpdateScreen} />
        <Stack.Screen name="ChangePin" component={ChangePin} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
