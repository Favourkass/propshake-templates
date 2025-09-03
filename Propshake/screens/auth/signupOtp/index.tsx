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
import { signupAtom } from "../CreateAccount";
import { useAtom } from "jotai";
import api from "../../../constants/api";
import AsyncStorage from "@react-native-async-storage/async-storage";
import Toast from "react-native-toast-message";

export default function SignupOtpInput({ navigation }: any) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [storeSignupData, setStoreSignupDatas] = useAtom(signupAtom);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [otp, setOtp] = useState("");
  const handleSignupTwo = async() => {
    // setLoading(true);
    setError("");
    let payload = {
      email: storeSignupData.email,
      otp: otp,
    };
    try {
      setLoading(true);
    //   console.log("Payload:", payload);
      const response = await api.post("/api/resident/register/step2", payload);
    //   console.log("Signup Response:", response.data);
      Toast.show({
        type: "success",
        text1: "Success",
        text2: response.data?.message || "Registration successful",
      });
      AsyncStorage.setItem("signUpToken", response.data.user.verify_token);
        navigation.navigate("SignupPassword");
    } catch (error: any) {
      console.error("Signup Error:", error);
      Alert.alert(
        "Error",
        error.response?.data?.message || "Something went wrong"
      );
    }
    finally{
        setLoading(false)
    }
  };

  const isActive = otp.length > 0;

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
          <Text style={tw`text-2xl font-bold mb-2`}>
            Enter Verification Code
          </Text>
          <Text style={tw`text-gray-500 mb-0`}>
            Kindly provide the 6-digit code sent to
          </Text>
          <Text style={tw`font-bold  mb-6`}>
            temitayoshomade@email.com{" "}
            <Text style={tw`text-[#F24A00] font-bold`}>Wrong email?</Text>
          </Text>
          <Text style={tw`mt-6 mb-2 text-base `}>
            Enter the OTP to verify your email
          </Text>
          <OtpInput onChangeCode={(code) => setOtp(code)} />
        </View>

        {/* Bottom button */}
        <View style={tw`mb-8`}>
          <DynamicButton
            text="Proceed"
            onPress={handleSignupTwo}
            isActive={isActive}
            loading={loading}
          />
        </View>
      </View>
    </KeyboardAvoidingView>
  );
}
