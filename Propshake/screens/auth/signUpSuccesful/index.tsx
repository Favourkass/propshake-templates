import React from "react";
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  SafeAreaView,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import tw from "twrnc";
import { imagesAndIcons } from "../../../constants/imagesAndIcons";

export default function SuccessScreen({ navigation }: any) {
  return (
    <SafeAreaView style={tw`flex-1 bg-white`}>
      <KeyboardAvoidingView
        style={tw`flex-1 bg-white`}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        {/* Center Content */}
        <View style={tw`flex-1 justify-center items-center px-6`}>
          <Image
            source={imagesAndIcons.successful}
            style={tw`w-42 h-42 mb-6`}
            resizeMode="contain"
          />
          <Text style={tw`text-2xl font-bold text-center`}>
            Welcome Onboard!
          </Text>
          <Text style={tw`text-gray-500 text-center mt-2 mb-6`}>
            Your account is ready. Let’s get you started on enjoying your estate
            community features
          </Text>
        </View>

        {/* Button at Bottom */}
        <View style={tw`p-6 bg-white`}>
          <TouchableOpacity
            style={[tw`py-3 rounded-[30px] bg-[#F24A00]`]}
            onPress={() => navigation.navigate("Login")}
          >
            <Text style={tw`text-center text-lg font-semibold text-white`}>
              Return to Login
            </Text>
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
