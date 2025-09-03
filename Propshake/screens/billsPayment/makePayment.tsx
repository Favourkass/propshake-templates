import React, { useState } from "react";
import { View, Text, TouchableOpacity, Image } from "react-native";
import { useNavigation } from "@react-navigation/native";
import tw from "twrnc";
import { imagesAndIcons } from "../../constants/imagesAndIcons"; // make sure icons exist here

const MakePayment = ({ navigation }: any) => {
  const [selectedBill, setSelectedBill] = useState<any>(null);

  const bills = [
    {
      id: "electricity",
      title: "Electricity",
      subtitle: "Token Purchase",
      icon: imagesAndIcons.electricityBill,
      navigate: "electricityBill",
    },
    {
      id: "water",
      title: "Water",
      subtitle: "Water Bills",
      icon: imagesAndIcons.waterBill,
      navigate: "electricityBill",
    },
    {
      id: "waste",
      title: "Waste",
      subtitle: "Waste Management",
      icon: imagesAndIcons.wasteBill,
      navigate: "electricityBill",
    },
    {
      id: "service",
      title: "Service Charge",
      subtitle: "Monthly Service",
      icon: imagesAndIcons.serviceCharge,
      navigate: "normalBill",
    },
    {
      id: "estate",
      title: "Estate Dues",
      subtitle: "Estate Payments",
      icon: imagesAndIcons.estateDues,
      navigate: "normalBill",
    },
    {
      id: "others",
      title: "Others",
      subtitle: "Other Bills",
      icon: imagesAndIcons.more,
      navigate: "normalBill",
    },
  ];

  const handleProceed = () => {
    const selected = bills.find((b) => b.id === selectedBill);
    if (selected) {
      navigation.navigate(selected.navigate); // ✅ dynamic navigation
    }
  };

  return (
    <View style={tw`flex-1 bg-white px-4 pt-14`}>
      {/* Header */}
      <View
        style={tw`flex-row items-center justify-between px-4 py-3 border-b border-gray-200`}
      >
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={tw`p-3 rounded-full`} // gives a round "touch face"
          hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }} // makes it even easier to press
        >
          <Image
            source={imagesAndIcons.arrowLeft}
            style={tw`w-7 h-7`}
            resizeMode="contain"
          />
        </TouchableOpacity>
        <Text style={tw`text-lg font-bold text-center flex-1 -ml-5`}>
          Bill Payments
        </Text>
        <View style={tw`w-5`} />
      </View>

      <Text style={tw`text-lg font-bold mt-10 mb-3`}>Select Bill Type</Text>
      <Text style={tw`text-gray-600 mb-6`}>
        Choose the type of bill you want to pay
      </Text>

      {/* Bill Cards */}
      <View style={tw`flex-row flex-wrap justify-between`}>
        {bills.map((bill) => {
          const isSelected = selectedBill === bill.id;
          return (
            <TouchableOpacity
              key={bill.id}
              style={tw.style(
                "w-[47%] h-28 mb-4 rounded-xl border items-center justify-center",
                isSelected
                  ? "border-[#F24A00] bg-orange-50"
                  : "border-gray-300 bg-white"
              )}
              onPress={() => setSelectedBill(bill.id)}
            >
              <Image source={bill.icon} style={tw`h-8 w-8 mb-2`} />
              <Text
                style={tw.style(
                  "font-semibold",
                  isSelected ? "text-[#F24A00]" : "text-black"
                )}
              >
                {bill.title}
              </Text>
              <Text style={tw`text-xs text-gray-500`}>{bill.subtitle}</Text>
            </TouchableOpacity>
          );
        })}
      </View>

      {/* Proceed Button */}
      <TouchableOpacity
        disabled={!selectedBill}
        style={tw.style(
          "w-full py-4 rounded-full mt-auto mb-10",
          selectedBill ? "bg-[#F24A00]" : "bg-gray-300"
        )}
        onPress={handleProceed}
      >
        <Text style={tw`text-center text-white font-bold text-base`}>
          Proceed
        </Text>
      </TouchableOpacity>
    </View>
  );
};

export default MakePayment;
