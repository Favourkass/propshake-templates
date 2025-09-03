import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  SafeAreaView,
} from "react-native";
import tw from "twrnc";
import OtpInput from "../../../components/otpInput";
import { imagesAndIcons } from "../../../constants/imagesAndIcons";
import api from "../../../constants/api";
import AsyncStorage from "@react-native-async-storage/async-storage";
import Toast from "react-native-toast-message";
import DynamicButton from "../../../components/dynamicBtn";

export default function NewOtpScreen({ navigation }: any) {
  const [otp, setOtp] = useState("");
  const [confirmOtp, setConfirmOtp] = useState("");
  const [timer, setTimer] = useState(300); // 5 minutes in seconds
  const [loading, setLoading] = useState(false);
  const isActive =
    otp.length === 6 && confirmOtp.length === 6 && otp === confirmOtp;

  useEffect(() => {
    if (timer > 0) {
      const countdown = setInterval(() => {
        setTimer((prev) => prev - 1);
      }, 1000);
      return () => clearInterval(countdown);
    }
  }, [timer]);

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60)
      .toString()
      .padStart(1, "0");
    const s = (seconds % 60).toString().padStart(2, "0");
    return `${m}:${s}`;
  };
  const handleProceed = async () => {
    if (!isActive) return;
    const getOtp = await AsyncStorage.getItem("storedOtp");
    try {
      setLoading(true);
      const response = await api.post("/api/estate/security/reset/password", {
        pin: otp,
        confirm_pin: confirmOtp,
        otp: getOtp,
      });
      navigation.navigate('Login')
    //   console.log("Reset PIN Response:", response.data);
    } catch (error: any) {
      console.error("Reset PIN Error:", error);
      Toast.show({
        type: "error",
        text1: "Error",
        text2: error.response?.data?.message || "Something went wrong",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={tw`flex-1 bg-white`}>
      <KeyboardAvoidingView
        style={tw`flex-1 bg-white`}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <ScrollView
          contentContainerStyle={[
            tw`pb-8`,
            {
              paddingHorizontal: 24,
              paddingTop: Platform.OS === "android" ? 40 : 20,
            },
          ]}
          keyboardShouldPersistTaps="handled"
        >
          {/* Arrow Left */}
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Image
              source={imagesAndIcons.arrowLeft}
              style={tw`w-8 h-8`}
              resizeMode="contain"
            />
          </TouchableOpacity>

          {/* Header */}
          <Text style={tw`text-3xl font-bold mt-4`}>New PIN</Text>
          <Text
            style={[tw`text-[#979797] mt-1`, { width: "80%", marginTop: 10 }]}
          >
            Enter your new PIN to reset your account access.
          </Text>

          {/* Label */}
          <Text style={tw`mt-6 mb-2 text-base mb-3`}>Enter New Pin</Text>
          <OtpInput onChangeCode={(code) => setOtp(code)} />
          <Text style={tw`mt-6 mb-2 text-base mb-3`}>Confirm New Pin</Text>
          <OtpInput onChangeCode={(code) => setConfirmOtp(code)} />
        </ScrollView>

        {/* Proceed Button at Bottom */}
        <View style={tw`p-6 bg-white`}>
          <DynamicButton
            text="Proceed"
            onPress={handleProceed}
            isActive={isActive}
            loading={loading}
          />
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
