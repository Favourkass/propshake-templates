import React, { useState } from "react";
import { View, Text, TouchableOpacity, Image, ScrollView } from "react-native";
import tw from "twrnc";
import { SafeAreaView } from "react-native-safe-area-context";
import DynamicInput from "../../components/Input";
import { imagesAndIcons } from "../../constants/imagesAndIcons";

const ElectricityBillForm = ({navigation}:any) => {
  const [selectedProvider, setSelectedProvider] = useState<string | null>(null);
  const [billingType, setBillingType] = useState<"Prepaid" | "Postpaid">(
    "Prepaid"
  );
  const [meterNumber, setMeterNumber] = useState("");
  const [meterName, setMeterName] = useState("");
  const [amount, setAmount] = useState("");

  const providers = [
    {
      id: "eko",
      name: "Eko Electricity",
      icon: imagesAndIcons.electricityBill,
    },
    { id: "ibadan", name: "Ibadan Electricity", icon: imagesAndIcons.ibadan },
    { id: "ikeja", name: "Ikeja Electricity", icon: imagesAndIcons.ikeja },
    { id: "others", name: "See all", icon: imagesAndIcons.more },
  ];

  return (
    <View style={tw`bg-white flex-1 mt-5`}>
    <SafeAreaView style={tw` bg-white px-4 pt-2`}>
      <View style={tw`flex-row items-center mb-4`}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={tw`text-xl mr-4`}>←</Text>
        </TouchableOpacity>
        <Text style={tw`text-lg font-bold flex-1 text-center`}>
          Electricity
        </Text>
        <View style={tw`w-6`} />
      </View>
      <Text style={tw`text-base font-semibold mb-2`}>Service Provider</Text>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={tw`mt-4`}
      >
        {providers.map((provider) => {
          const isSelected = selectedProvider === provider.id;
          return (
            <TouchableOpacity
              key={provider.id}
              onPress={() => setSelectedProvider(provider.id)}
              style={tw`relative items-center mr-8 w-30`} // wider card for spacing
            >
              {/* Check/Uncheck at Top-Right */}
              <Image
                source={
                  isSelected ? imagesAndIcons.Checkbox : imagesAndIcons.uncheck
                }
                style={tw`h-5 w-5 absolute top-1 right-0`} // spaced from main icon
              />

              {/* Main Icon */}
              <Image source={provider.icon} style={tw`h-14 w-14 mb-2`} />

              {/* Provider Name (stacked text) */}
              <View style={tw`items-center`}>
                <Text
                  style={tw.style(
                    "text-sm font-semibold",
                    isSelected ? "text-[#F24A00]" : "text-gray-700"
                  )}
                >
                  {provider.name.split(" ")[0]}
                </Text>
                <Text
                  style={tw.style(
                    "text-xs",
                    isSelected ? "text-[#F24A00]" : "text-gray-500"
                  )}
                >
                  {provider.name.split(" ").slice(1).join(" ") || "Electricity"}
                </Text>
              </View>
            </TouchableOpacity>
          );
        })}
      </ScrollView>
      <View style={[tw`flex-row mb-6 mt-10`]}>
        {["Prepaid", "Postpaid"].map((type) => {
          const isActive = billingType === type;
          return (
            <TouchableOpacity
              key={type}
              onPress={() => setBillingType(type as "Prepaid" | "Postpaid")}
              style={tw.style(
                "flex-1 py-3 border rounded-lg mr-2 items-center",
                isActive
                  ? "border-[#F24A00] bg-orange-50"
                  : "border-gray-300 bg-white"
              )}
            >
              <Text
                style={tw.style(
                  "font-medium",
                  isActive ? "text-[#F24A00]" : "text-gray-600"
                )}
              >
                {type}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>

      {/* Dynamic Inputs */}
      <DynamicInput
        label="Meter Number"
        placeholder="Enter Meter Number"
        value={meterNumber}
        onChangeText={setMeterNumber}
        type="text"
      />
      <DynamicInput
        label="Meter Name"
        placeholder="Enter Meter Name"
        value={meterName}
        onChangeText={setMeterName}
        type="text"
      />
      <DynamicInput
        label="Amount"
        placeholder="Enter Amount"
        value={amount}
        onChangeText={setAmount}
        type="text"
      />

      {/* Proceed Button */}
      <TouchableOpacity
        style={tw.style(
          "w-full py-4 rounded-full mt-15",
          selectedProvider && meterNumber && amount
            ? "bg-[#F24A00]"
            : "bg-gray-300"
        )}
        disabled={!selectedProvider || !meterNumber || !amount}
        onPress={() => navigation.navigate('proceedPage')}
      >
        <Text style={tw`text-center text-white font-bold text-base`}>
          Proceed
        </Text>
      </TouchableOpacity>
    </SafeAreaView>
    </View>
  );
};

export default ElectricityBillForm;
