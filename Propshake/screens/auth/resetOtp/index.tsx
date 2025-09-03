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
import OtpInput from "../../../components/otpinput";
import { imagesAndIcons } from "../../../constants/imagesAndIcons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import api from "../../../constants/api";
import Toast from "react-native-toast-message";
import { atom, useAtom } from "jotai";
import { emailStore } from "../forgotPassword";

export default function ForgotPasswordOtpInput({ navigation }: any) {
  const [email, setEmail] = useAtom(emailStore);
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [otp, setOtp] = useState("");
  const handleLogin = async () => {
    // setLoading(true);
    const token = AsyncStorage.getItem("forgotPasswordOtp");
    setError("");
    let payload = {
      token: token,
      otp: otp,
    };
    try {
      const response = await api.post(
        "/api/resident/resetpassword/otp",
        payload
      );
      Toast.show({
        type: "success",
        text1: "Success",
        text2: response.data?.message || "Check your email for the OTP",
      });
      // console.log(response.data);
      navigation.navigate("UpdatePassword");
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

  const isActive = otp.length > 5;

  return (
    <KeyboardAvoidingView
      style={tw`flex-1 bg-white`}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <View style={tw`flex-1 justify-between px-6 mt-20`}>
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
          <Text style={tw`text-gray-500 mb-0`}>
            A 6-digit OTP has been sent to
          </Text>
          <Text style={tw`text-gray-500 mb-6`}>
            {email}
            <Text style={tw`text-[#F24A00] font-bold`}> Not your email?</Text>
          </Text>
          <Text style={tw`mt-6 mb-2 text-base `}>Enter the OTP to proceed</Text>
          <OtpInput onChangeCode={(code) => setOtp(code)} />
        </View>

        {/* Bottom button */}
        <View style={tw`mb-8`}>
          <DynamicButton
            text="Reset Password"
            onPress={handleLogin}
            isActive={isActive}
            loading={loading}
          />
        </View>
      </View>
    </KeyboardAvoidingView>
  );
}
