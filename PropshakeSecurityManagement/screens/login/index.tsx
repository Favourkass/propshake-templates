import React, { useState } from "react";
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  SafeAreaView,
  Alert,
  ActivityIndicator,
} from "react-native";
import tw from "twrnc";
import { PhoneInput } from "../../components/countryCodeInput";
import OtpInput from "../../components/otpInput";
import { imagesAndIcons } from "../../constants/imagesAndIcons";
import api from "../../constants/api";
import { atom, useAtom } from "jotai";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useSatoshiFont } from "../../fonts-controller";
import { useFonts } from "expo-font";

export const loginAtom = atom(null);

export default function LoginScreen({ navigation }: any) {
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState("");
  const [loading, setLoading] = useState(false);
  const [loginData, setLoginData] = useAtom(loginAtom);
  const isActive = phone.length > 0 && otp.length === 6;
  const fontsLoaded = useSatoshiFont();
  const [loadedFonts] = useFonts({
    Regular: require("../../assets/fonts/Satoshi-Bold.ttf"),
  });

  const handleLogin = async () => {
    if (!isActive) return;

    try {
      setLoading(true);
      const response = await api.post("/api/estate/security/login", {
        code: otp,
        phone: phone,
      });
      await AsyncStorage.setItem("token", response.data.security.token);
      setLoginData(response.data);
      // Example: Check response and navigate
      navigation.navigate("HomeDrawer");
      Alert.alert("Succesful", response.data?.message || "Invalid details");
    } catch (error: any) {
      console.error("Login Error:", error);
      Alert.alert(
        "Error",
        error.response?.data?.message || "Something went wrong"
      );
    } finally {
      setLoading(false);
    }
  };
  if (!fontsLoaded) {
    
    return <ActivityIndicator/>;
  }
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
          <TouchableOpacity>
            <Image
              source={imagesAndIcons.arrowLeft}
              style={tw`w-8 h-8`}
              resizeMode="contain"
            />
          </TouchableOpacity>

          {/* Header */}
          <Text style={[tw`text-3xl mt-4`, { fontFamily: "Satoshi-" }]}>
            Log In
          </Text>
          <Text
            style={[
              tw`text-[#979797] mt-1`,
              { fontFamily: "Satoshi-Regular", fontSize: 15 },
            ]}
          >
            Please enter your login details to proceed
          </Text>

          {/* Phone Number */}
          <Text style={tw`mt-6 mb-2 text-base`}>Phone Number</Text>
          <PhoneInput onChangePhone={(value) => setPhone(value)} />

          {/* OTP */}
          <Text style={tw`mt-6 mb-2 text-base `}>Login Pin</Text>
          <OtpInput onChangeCode={(code) => setOtp(code)} />

          {/* Forgot Pin */}
          <TouchableOpacity onPress={() => navigation.navigate("ForgotPin")}>
            <Text style={tw`text-[#F03304] mt-3`}>Forgot Pin?</Text>
          </TouchableOpacity>
        </ScrollView>

        {/* Login Button */}
        <View style={tw`p-6 bg-white`}>
          <TouchableOpacity
            style={[
              tw`py-3 rounded-[30px]`,
              isActive ? tw`bg-[#F24A00]` : tw`bg-[#DCDCDC]`,
            ]}
            disabled={!isActive || loading}
            onPress={handleLogin}
          >
            <Text
              style={[
                tw`text-center text-lg font-bold`,
                isActive ? tw`text-white` : tw`text-gray-500`,
                { fontFamily: "Regular" },
              ]}
            >
              {loading ? "Logging in..." : "Log In"}
            </Text>
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
