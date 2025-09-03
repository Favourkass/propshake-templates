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
import OtpInput from "../../components/otpInput";
import { imagesAndIcons } from "../../constants/imagesAndIcons";
import api from "../../constants/api";
import Toast from "react-native-toast-message";
import DynamicButton from "../../components/dynamicBtn";

export default function ChangePin({ navigation }: any) {
  const [oldPin, setOldPin] = useState("");
  const [newPin, setNewPin] = useState("");
  const [loading, setLoading] = useState(false);

  const isActive = oldPin.length === 6 && newPin.length === 6;

  const handleProceed = async () => {
    if (!isActive) return;

    try {
      setLoading(true);
      const response = await api.post("/api/estate/security/update/pin", {
        current_pin: oldPin,
        new_pin: newPin,
      });

    //   console.log("✅ Change PIN Response:", response.data);
      Toast.show({
        type: "success",
        text1: "Success",
        text2: "PIN updated successfully",
      });

      navigation.goBack();
    } catch (error: any) {
      console.error("❌ Change PIN Error:", error);
      Toast.show({
        type: "error",
        text1: "Error",
        text2: error.response?.data?.message || "Failed to update PIN",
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
          <Text style={tw`text-3xl font-bold mt-4`}>Change PIN</Text>
          <Text
            style={[tw`text-[#979797] mt-1`, { width: "80%", marginTop: 10 }]}
          >
            Enter your old PIN and new PIN to proceed
          </Text>

          {/* Old PIN */}
          <Text style={tw`mt-6 mb-2 text-base`}>Enter Old PIN</Text>
          <OtpInput onChangeCode={(code) => setOldPin(code)} />

          {/* New PIN */}
          <Text style={tw`mt-6 mb-2 text-base`}>Enter New PIN</Text>
          <OtpInput onChangeCode={(code) => setNewPin(code)} />
        </ScrollView>

        {/* Proceed Button */}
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
