import React, { useState } from "react";
import {
  View,
  Text,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Image,
  TouchableOpacity,
  Alert,
} from "react-native";
import tw from "twrnc";
import DynamicButton from "../../../components/button";
import DynamicInput from "../../../components/Input";
import { imagesAndIcons } from "../../../constants/imagesAndIcons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import api from "../../../constants/api";
import Toast from "react-native-toast-message";
import { atom, useAtom } from "jotai";

export default function UpdatePasswordScreen({ navigation }: any) {
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);
  // Password checks
  const checks = [
    {
      label: "Must contain at least 8 characters",
      test: (val: string) => val.length >= 8,
    },
    { label: "Upper case character", test: (val: string) => /[A-Z]/.test(val) },
    { label: "Lower case character", test: (val: string) => /[a-z]/.test(val) },
    { label: "Number", test: (val: string) => /\d/.test(val) },
    {
      label: "Special character",
      test: (val: string) => /[^A-Za-z0-9]/.test(val),
    },
  ];

  const passedChecks = checks.every((check) => check.test(password));
  const passwordsMatch = password === confirmPassword && password.length > 0;
  const isActive = passedChecks && passwordsMatch;

  const handleUpdate = async () => {
    const signUpToken = await AsyncStorage.getItem("forgotPasswordOtp");
    let payload = {
      password: password,
      token: signUpToken,
      confirm_password: confirmPassword,
    };
    setLoading(true);
    try {
      const response = await api.post("/api/resident/resetpassword", payload);
    //   console.log(response.data);
      navigation.navigate("Success");
    } catch (error: any) {
      console.error("Signup Error:", error);
      Alert.alert(
        "Error",
        error.response?.data?.message || "Something went wrong"
      );
    } finally {
      setLoading(false);
    }
    // console.log("Password updated");
  };

  return (
    <KeyboardAvoidingView
      style={tw`flex-1 bg-white`}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      {/* Scrollable content */}
      <ScrollView
        contentContainerStyle={tw`flex-grow px-6 pt-15 pb-24`} // pt-12 for top margin, pb-24 so button doesn't overlap
        keyboardShouldPersistTaps="handled"
      >
        <TouchableOpacity onPress={() => navigation.goBack()} style={tw`mb-8`}>
          <Image
            source={imagesAndIcons.arrowLeft}
            style={tw`w-8 h-8`}
            resizeMode="contain"
          />
        </TouchableOpacity>
        {/* Header */}
        <Text style={tw`text-2xl font-bold mb-2`}>Update your Password</Text>
        <Text style={tw`text-gray-500 mb-6`}>
          Create a new password to regain access to your account
        </Text>

        {/* Password input */}
        <DynamicInput
          label="New Password"
          placeholder="Enter New Password"
          value={password}
          onChangeText={setPassword}
          type="password"
        />

        {/* Checks */}
        <View style={tw`mt-3`}>
          {checks.map((check, index) => {
            const passed = check.test(password);
            return (
              <View key={index} style={tw`flex-row items-center mb-2`}>
                {passed ? (
                  <Image
                    source={imagesAndIcons.Check}
                    style={tw`h-3 w-3 mr-2`} // mr-2 gives space between icon and text
                  />
                ) : (
                  <Image
                    source={imagesAndIcons.AsteriskSimple}
                    style={tw`h-3 w-3 mr-2`} // mr-2 gives space between icon and text
                  />
                )}
                <Text style={tw`${passed ? "text-black" : "text-[#979797]"}`}>
                  {check.label}
                </Text>
              </View>
            );
          })}
        </View>

        {/* Confirm password */}
        <View style={tw`mt-6`}>
          <DynamicInput
            label="Confirm Password"
            placeholder="Re-enter Password"
            value={confirmPassword}
            onChangeText={setConfirmPassword}
            type="password"
          />
        </View>
      </ScrollView>

      {/* Fixed button at bottom */}
      <View style={tw`px-6 pb-8`}>
        <DynamicButton
          text="Update Password"
          onPress={handleUpdate}
          isActive={isActive}
          loading={loading}
        />
      </View>
    </KeyboardAvoidingView>
  );
}
