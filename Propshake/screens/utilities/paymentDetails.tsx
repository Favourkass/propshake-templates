import React from "react";
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  Image,
} from "react-native";
import tw from "twrnc";
import { ArrowLeft } from "lucide-react-native";
import { imagesAndIcons } from "../../constants/imagesAndIcons";

export default function PaymentDetailsScreen({ navigation }:any) {
  return (
    <ScrollView contentContainerStyle={tw`flex-grow bg-white px-4 pt-12`}>
      {/* Header */}
      <View style={tw`flex-row items-center justify-between mb-8 mt-10`}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <ArrowLeft size={22} color="#111" />
        </TouchableOpacity>
        <Text style={tw`text-lg font-bold text-gray-900`}>Payments</Text>
        <View style={{ width: 22 }} /> 
      </View>

      {/* Success Section */}
      <View style={tw`items-center mb-6`}>
        <Image
          source={imagesAndIcons.succsIcon}
          style={tw`h-24 w-24 mb-3`}
          resizeMode="contain"
        />
        <Text style={tw`text-2xl font-semibold text-gray-800`}>
          Payment Successful
        </Text>
        <Text style={tw`text-sm text-semibold mt-4`}>Amount Paid</Text>
        <Text style={tw`text-2xl font-bold text-gray-900 mt-4`}>
          ₦150,000
        </Text>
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

      {/* Buttons */}
      <View style={tw`flex-row justify-between`}>
        <TouchableOpacity style={tw`rounded-[20px] overflow-hidden`}>
          <Image
            source={imagesAndIcons.downloadIcon}
            style={tw`h-20 w-40`}
            resizeMode="contain"
          />
        </TouchableOpacity>

        <TouchableOpacity style={tw`rounded-[20px] overflow-hidden`}>
          <Image
            source={imagesAndIcons.shareBtn}
            style={tw`h-20 w-40`}
            resizeMode="contain"
          />
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}
