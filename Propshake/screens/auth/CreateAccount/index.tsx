import React, { useState } from "react";
import {
  View,
  Text,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  TouchableOpacity,
  Alert,
} from "react-native";
import tw from "twrnc";
import DynamicButton from "../../../components/button";
import DynamicInput from "../../../components/Input";
import { PhoneInput } from "../../../components/countryCodeInput";
import api from "../../../constants/api";
import AsyncStorage from "@react-native-async-storage/async-storage";
import Toast from "react-native-toast-message";
import { atom, useAtom } from "jotai";

export const signupAtom = atom<any>({});

export default function SignupScreen({ navigation }: any) {
  const [email, setEmail] = useState("");
  const [firstName, setFirstNasme] = useState("");
  const [checked, setChecked] = useState(false);
  const [lastName, setLastName] = useState("");
  const [password, setPassword] = useState("");
  const [storeSignupData, setStoreSignupDatas] = useAtom(signupAtom);
  const [phone, setPhone] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSignUp = async () => {
    // setLoading(true);
    setError("");
    let payload = {
      first_name: firstName,
      last_name: lastName,
      email: email,
      contact_number: phone,
    };
// console.log(payload)
    try {
      setLoading(true);
      setStoreSignupDatas(payload);
      const response = await api.post("/api/resident/register/step1", {
        first_name: firstName,
        last_name: lastName,
        email: email,
        contact_number: phone,
      });
      Toast.show({
        type: "success",
        text1: "Success",
        text2: response.data?.message || "Registration successful",
      });

      // console.log("Login Response:", response.data);
      
      navigation.navigate("SignupOtpInput");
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

  const isActive =
    email.length > 0 &&
    phone.length > 0 &&
    firstName.length > 0 &&
    lastName.length > 0;

  return (
    <KeyboardAvoidingView
      style={tw`flex-1 bg-white`}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <View style={tw`flex-1 justify-between px-6 mt-15`}>
        {/* Top content */}
        <View>
          <Text style={tw`text-2xl font-bold mb-2`}>Create an Account</Text>
          <Text style={[tw`text-gray-500 mb-6`, { width: "90%" }]}>
            Provide your details to complete your sign up process
          </Text>

          <DynamicInput
            label="First Name"
            placeholder="Enter First Name"
            value={firstName}
            onChangeText={setFirstNasme}
            type="text"
          />
          <DynamicInput
            label="Last Name"
            placeholder="Enter Last Name"
            value={lastName}
            onChangeText={setLastName}
            type="text"
          />
          <DynamicInput
            label="Email Address"
            placeholder="Enter Email Address"
            value={email}
            onChangeText={setEmail}
            type="text"
          />

          <Text style={tw`mt-6 mb-2 text-base`}>Phone Number</Text>
          <PhoneInput onChangePhone={(value) => setPhone(value)} />
          <View style={tw`flex-row items-center justify-between mt-3`}>
            <TouchableOpacity
              style={tw`w-5 h-5 border-2 border-[#979797] rounded bg-white items-center justify-center`}
              onPress={() => setChecked(!checked)}
              activeOpacity={0.8}
            >
              {checked && <View style={tw`w-3 h-3 bg-[#F24A00] rounded-sm`} />}
            </TouchableOpacity>

            <Text
              style={[tw`text-xs text-gray-500 ml-2 flex-1`, { fontSize: 10 }]}
            >
              I have read and agree to the{" "}
              <Text style={tw`text-[#F24A00] font-bold`}>Terms of Use</Text> and{" "}
              <Text style={tw`text-[#F24A00] font-bold`}>Privacy Policy</Text>
            </Text>
          </View>
        </View>

        {/* Bottom button */}
        <View style={tw`mb-8`}>
          <DynamicButton
            text="Sign Up"
            onPress={handleSignUp}
            isActive={isActive}
            loading={loading}
          />
          <Text style={tw`mt-4 text-center text-gray-500`}>
            Already have an account?{" "}
            <Text style={tw`text-[#F24A00] font-bold`}>Login</Text>
          </Text>
        </View>
      </View>
    </KeyboardAvoidingView>
  );
}
