import React, { useState } from "react";
import {
  View,
  Text,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  TouchableOpacity,
  Image,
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

export const emailStore = atom<any>("");
export default function ForgotPassword({ navigation }: any) {
  const [email, setEmail] = useAtom(emailStore);
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleForgotPassword = async () => {
    let payload = {
      email: email,
    };
    try {
        setLoading(true)
      const response = await api.post("/api/resident/forgotpassword", payload);
      Toast.show({
        type: "success",
        text1: "Success",
        text2: response.data?.message || "Check your email for the OTP",
      });
      // Store the OTP token in AsyncStorage
    //   console.log(response.data);
      AsyncStorage.setItem("forgotPasswordOtp", response.data.token);
        navigation.navigate("ForgotPasswordOtpInput");
    } catch (error: any) {
      console.error("Signup Error:", error);
      Alert.alert(
        "Error",
        error.response?.data?.message || "Something went wrong"
      );
    } finally {
      setLoading(false);
    }
  };

  const isActive = email.length > 0;

  return (
    <KeyboardAvoidingView
      style={tw`flex-1 bg-white`}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <View style={tw`flex-1 justify-between px-6 mt-15`}>
        {/* Top content */}

        <View>
          <TouchableOpacity
            onPress={() => navigation.goBack()}
            style={tw`mb-8`}
          >
            <Image
              source={imagesAndIcons.arrowLeft}
              style={tw`w-8 h-8`}
              resizeMode="contain"
            />
          </TouchableOpacity>
          <Text style={tw`text-2xl font-bold mb-2`}>Forgot Password</Text>
          <Text style={tw`text-gray-500 mb-6`}>
            Enter your registered email address
          </Text>

          <DynamicInput
            label="Email Address"
            placeholder="Enter Email Address"
            value={email}
            onChangeText={setEmail}
            type="text"
          />
        </View>

        {/* Bottom button */}
        <View style={tw`mb-8`}>
          <DynamicButton
            text="Proceed"
            onPress={handleForgotPassword}
            isActive={isActive}
            loading={loading}
          />
        </View>
      </View>
    </KeyboardAvoidingView>
  );
}
