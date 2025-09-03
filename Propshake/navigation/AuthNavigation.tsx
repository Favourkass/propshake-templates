import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

// Screens
import LoginScreen from "../screens/login";
import ForgotPassword from "../screens/auth/forgotPassword";
import ForgotPasswordOtpInput from "../screens/auth/resetOtp";
import UpdatePasswordScreen from "../screens/auth/changePassword";
import SignupScreen from "../screens/auth/CreateAccount";
import SignupOtpInput from "../screens/auth/signupOtp";
import SignupPassword from "../screens/auth/signupPassword";
import SuccessScreen from "../screens/auth/signUpSuccesful";

export type AuthStackParamList = {
  Login: undefined;
  ForgotPassword: undefined;
  ForgotPasswordOtpInput: undefined;
  UpdatePassword: undefined;
  Signup: undefined;
  SignupOtpInput: undefined;
  SignupPassword: undefined;
  Success: undefined;

  // Signup: undefined;
};

const Stack = createNativeStackNavigator<AuthStackParamList>();

export default function AuthNavigation() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
      }}
    >
      <Stack.Screen name="Login" component={LoginScreen} />
      <Stack.Screen name="UpdatePassword" component={UpdatePasswordScreen} />
      <Stack.Screen name="ForgotPassword" component={ForgotPassword} />
      <Stack.Screen name="Signup" component={SignupScreen} />
      <Stack.Screen name="SignupOtpInput" component={SignupOtpInput} />
      <Stack.Screen name="Success" component={SuccessScreen} />
      <Stack.Screen name="SignupPassword" component={SignupPassword} />
      <Stack.Screen
        name="ForgotPasswordOtpInput"
        component={ForgotPasswordOtpInput}
      />
    </Stack.Navigator>
  );
}
