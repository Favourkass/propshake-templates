// ForgotPinScreen.tsx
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
} from "react-native";
import tw from "twrnc";
import { PhoneInput } from "../../../components/countryCodeInput";
import { imagesAndIcons } from "../../../constants/imagesAndIcons";
import api from "../../../constants/api";
import AsyncStorage from "@react-native-async-storage/async-storage";
import Toast from "react-native-toast-message";
import DynamicButton from "../../../components/dynamicBtn";

export default function ForgotPinScreen({ navigation }: any) {
  const [phone, setPhone] = useState("");
  const [loading, setLoading] = useState(false);

  const isActive = phone.length > 7;

  const handleForgetPassword = async () => {
    setLoading(true);
    let payload = {
      phone: phone,
    };
    try {
        const response = await api.post('/api/estate/security/forgot/password',payload)
        // console.log(response.data)
        await AsyncStorage.setItem("phone", phone);
        navigation.navigate("ResetPin")
    } catch (error: any) {

    }
    finally{
        setLoading(false)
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
          <Text style={tw`text-3xl font-bold mt-4`}>Forgot Pin</Text>
          <Text style={tw`text-[#979797] mt-1`}>
            Enter your registered phone number
          </Text>

          {/* Phone Number */}
          <Text style={tw`mt-6 mb-2 text-base`}>Phone Number</Text>
          <PhoneInput onChangePhone={(value) => setPhone(value)} />
        </ScrollView>

        {/* Proceed Button at Bottom */}
        <View style={tw`p-6 bg-white`}>
         <DynamicButton
            text="Proceed"
            onPress={handleForgetPassword}
            isActive={isActive}
            loading={loading}
          />
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
