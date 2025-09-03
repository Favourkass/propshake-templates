import React from "react";
import { View, Text, TouchableOpacity, ScrollView } from "react-native";
import tw from "twrnc";
import { ArrowLeft } from "lucide-react-native";
import DynamicButton from "../../components/button";

export default function ProceedPage({ navigation }: any) {
  return (
    <View style={tw`flex-1 bg-white`}>
      {/* Scrollable content */}
      <ScrollView
        contentContainerStyle={tw`px-4 pt-12 pb-28`} // extra bottom padding for button space
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={tw`flex-row items-center justify-between mb-8 mt-10`}>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <ArrowLeft size={22} color="#111" />
          </TouchableOpacity>
          <Text style={tw`text-lg font-bold text-gray-900`}>Bill Payment</Text>
          <View style={{ width: 22 }} />
        </View>

        {/* Success Section */}
        <View style={tw`mb-6`}>
          <Text style={tw`text-base text-gray-800`}>You’re about to pay</Text>
          <View style={tw`items-center mb-6`}>
            <Text style={tw`text-sm font-semibold mt-4`}>Amount</Text>
            <Text style={tw`text-2xl font-bold text-gray-900 mt-4`}>
              ₦150,000
            </Text>
          </View>
        </View>

        {/* Payment Info Table */}
        <View style={tw`rounded-xl overflow-hidden border border-[#EEEEEE] mb-6`}>
          <View style={tw`flex-row justify-between px-4 py-3 border-b border-[#EEEEEE]`}>
            <Text style={tw`text-gray-500`}>Payment ID</Text>
            <Text style={tw`text-black`}>#123456</Text>
          </View>
          <View style={tw`flex-row justify-between px-4 py-3 border-b border-[#EEEEEE]`}>
            <Text style={tw`text-gray-500`}>Date</Text>
            <Text style={tw`text-black`}>Aug 15, 2025, 12:30 AM</Text>
          </View>
          <View style={tw`flex-row justify-between px-4 py-3 border-b border-[#EEEEEE]`}>
            <Text style={tw`text-gray-500`}>Bill Type</Text>
            <Text style={tw`text-black`}>Service Charge</Text>
          </View>
          <View style={tw`flex-row justify-between px-4 py-3`}>
            <Text style={tw`text-gray-500`}>Status</Text>
            <Text style={tw`text-green-600`}>Successful</Text>
          </View>
        </View>
      </ScrollView>

      {/* Fixed Button */}
      <View style={tw`absolute bottom-0 left-0 right-0 p-4 bg-white border-t border-gray-200`}>
        <DynamicButton
          text="Proceed"
          onPress={() => {}}
          // isActive={isActive}
          // loading={loading}
        />
      </View>
    </View>
  );
}
