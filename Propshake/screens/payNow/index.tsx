import React from "react";
import { View, Text, Image, TouchableOpacity, FlatList } from "react-native";
import tw from "twrnc";
import { imagesAndIcons } from "../../constants/imagesAndIcons"; // ← adjust path

type Bill = {
  id: string;
  kind: "water" | "estate" | "waste" | "service" | "electricity";
  title: string;
  status: "Overdue" | "Due Soon";
  due: string; // e.g. "Aug 13, 2025"
  amount: number; // kobo/naira value
};

const ICONS: Record<Bill["kind"], any> = {
  water: imagesAndIcons.waterBill, // ← replace with your exact keys
  estate: imagesAndIcons.estateDues, // e.g. estate/dues icon
  waste: imagesAndIcons.wasteBill,
  service: imagesAndIcons.serviceCharge,
  electricity: imagesAndIcons.electricityBill,
};

const OUTSTANDING: Bill[] = [
  {
    id: "1",
    kind: "water",
    title: "Water Bill",
    status: "Overdue",
    due: "Aug 13, 2025",
    amount: 50000,
  },
  {
    id: "2",
    kind: "estate",
    title: "Estate Dues",
    status: "Overdue",
    due: "Jul 13, 2025",
    amount: 80000,
  },
  {
    id: "3",
    kind: "waste",
    title: "Waste Bill",
    status: "Overdue",
    due: "Jul 8, 2025",
    amount: 30000,
  },
];

const currency = (n: number) => `₦${n.toLocaleString()}`;

function StatusPill({ label }: { label: Bill["status"] }) {
  const isOverdue = label === "Overdue";
  return (
    <View
      style={tw.style(
        "px-2 py-1 rounded-full flex-row items-center",
        isOverdue ? "bg-[#EB001B1A]" : "bg-[#FFCA501A]"
      )}
    >
      {/* small dot */}
      <View
        style={tw.style(
          "w-1.5 h-1.5 rounded-full mr-1",
          isOverdue ? "bg-[#EB001B]" : "bg-[#FFCA50]"
        )}
      />
      <Text
        style={tw.style(
          "text-[11px]", // removed font-semibold
          isOverdue ? "text-[#EB001B]" : "text-[#A07100]"
        )}
      >
        {label}
      </Text>
    </View>
  );
}

function BillRow({ item }: { item: Bill }) {
  return (
    <View
      style={tw`flex-row items-center justify-between bg-white rounded-xl border border-[#E6E8F2] px-4 py-3 mb-3`}
    >
      <View style={tw`flex-row items-center flex-1`}>
        <Image
          source={ICONS[item.kind]}
          style={tw`w-7 h-7`}
          resizeMode="contain"
        />

        <View style={tw`flex-1 ml-2`}>
          <Text
            style={tw`text-[15px] font-semibold text-[#323232]`}
            numberOfLines={1}
          >
            {item.title}
          </Text>

          <View style={tw`flex-row items-center mt-1`}>
            <StatusPill label={item.status} />
            <Text style={tw`ml-3 text-[12px] text-[#8E8E93]`}>{item.due}</Text>
          </View>
        </View>
      </View>

      <View style={tw`items-end ml-3`}>
        <Text style={tw`text-[13px] font-bold text-[#0B0B0B] mb-2`}>
          {currency(item.amount)}
        </Text>
        <TouchableOpacity
          activeOpacity={0.85}
          style={tw`bg-[#F24A00] rounded-full px-4 py-1.5`}
          onPress={() => {}}
        >
          <Text style={tw`text-white text-[12px] font-bold`}>Pay</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

export default function OutstandingBillsScreen({ navigation }: any) {
  return (
    <View style={tw`flex-1 bg-white pt-10`}>
      {/* Header */}
      <View style={tw`flex-row items-center justify-between px-4 pt-4 pb-2 mb-4`}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Image
            source={imagesAndIcons.arrowLeft}
            style={tw`w-7 h-7`}
            resizeMode="contain"
          />
        </TouchableOpacity>

        {/* spacer to balance back icon size */}
        <View style={tw`w-7 h-7`} />
      </View>
      <Text style={tw`text-[25px] font-bold px-4 mb-3`}>Outstanding Bills</Text>

      {/* List */}
      <FlatList
        data={OUTSTANDING}
        keyExtractor={(i) => i.id}
        renderItem={({ item }) => <BillRow item={item} />}
        contentContainerStyle={tw`px-4 pt-2 pb-6`}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}
