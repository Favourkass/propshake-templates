import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  Image,
  ScrollView,
} from "react-native";
import tw from "twrnc";
import { SafeAreaView } from "react-native-safe-area-context";
import DynamicInput from "../../components/Input";
import { imagesAndIcons } from "../../constants/imagesAndIcons";

const NormalBillsForm = ({ navigation }: any) => {
  const [selectedProvider, setSelectedProvider] = useState<string | null>(null);
  const [billingType, setBillingType] = useState<"Prepaid" | "Postpaid">(
    "Prepaid"
  );

  const [meterNumber, setMeterNumber] = useState("");
  const [meterName, setMeterName] = useState("");
  const [amount, setAmount] = useState("");

  return (
    <SafeAreaView style={tw`flex-1 bg-white px-4 pt-2`}>
      {/* Header */}
      <View style={tw`flex-row items-center mb-4`}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={tw`text-xl mr-4`}>←</Text>
        </TouchableOpacity>
        <Text style={tw`text-lg font-bold flex-1 text-center`}>
         Bill Payments
        </Text>
        <View style={tw`w-6`} /> {/* Spacer to balance center */}
      </View>

      {/* Service Provider */}
      <Text style={tw`text-base font-semibold mb-2`}>Service Provider</Text>

      {/* Billing Type Toggle */}

      {/* Dynamic Inputs */}
      <DynamicInput
        label="Amount"
        placeholder="Enter Amount"
        value={meterNumber}
        onChangeText={setMeterNumber}
        type="text"
      />
      <DynamicInput
        label="Narration"
        placeholder="Enter Narration"
        value={meterName}
        onChangeText={setMeterName}
        type="text"
      />
      

      {/* Proceed Button */}
      <TouchableOpacity
        style={tw.style(
          "w-full py-4 rounded-full mt-8",
          selectedProvider && meterNumber && amount
            ? "bg-[#F24A00]"
            : "bg-gray-300"
        )}
        disabled={!selectedProvider || !meterNumber || !amount}
        onPress={() => console.log("Proceed with payment")}
      >
        <Text style={tw`text-center text-white font-bold text-base`}>
          Proceed
        </Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
};

export default NormalBillsForm;
