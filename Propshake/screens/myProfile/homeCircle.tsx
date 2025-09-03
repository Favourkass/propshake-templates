// screens/UtilitiesScreen.tsx
import React, { useState } from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Image,
  FlatList,
  Dimensions,
  ImageBackground,
  NativeSyntheticEvent,
  NativeScrollEvent,
  Modal,
  Platform,
} from "react-native";
import tw from "twrnc";
import { imagesAndIcons } from "../../constants/imagesAndIcons";
import PaymentDetailsBottomSheet from "../utilities/paymentDetailsModal";
import DateTimePicker from "@react-native-community/datetimepicker";
import { Ionicons } from "@expo/vector-icons";
import DynamicInput from "../../components/Input";
import { ArrowLeft } from "lucide-react-native";
import { Plus, Filter } from "lucide-react-native";
import { StatusPill } from "../../components/statusPill";

type Status = "Overdue" | "Due Soon" | "Successful";

const { width } = Dimensions.get("window");

function Pill({ status }: { status: Status }) {
  if (status === "Successful") {
    return (
      <View style={tw`px-2 py-0.5 rounded-full bg-[#22C55E1A]`}>
        <Text style={tw`text-[11px] text-[#16A34A]`}>Successful</Text>
      </View>
    );
  }
  const isOverdue = status === "Overdue";
  return (
    <View
      style={tw.style(
        "px-2 py-0.5 rounded-full flex-row items-center",
        isOverdue ? "bg-[#EB001B1A]" : "bg-[#FFCA501A]"
      )}
    >
      <View
        style={tw.style(
          "w-1.5 h-1.5 rounded-full mr-1",
          isOverdue ? "bg-[#EB001B]" : "bg-[#FFCA50]"
        )}
      />
      <Text
        style={tw.style(
          "text-[11px]",
          isOverdue ? "text-[#EB001B]" : "text-[#A07100]"
        )}
      >
        {status}
      </Text>
    </View>
  );
}

const payments = [
  {
    id: "1",
    title: "Sonma Okafor",
    date: "Aug 15, 2025 12:30 AM",
    amount: "₦150,000",
    status: "Active",
    role: "Family",
    phone: "2348123456789",
  },
  {
    id: "2",
    title: "Water Bill",
    date: "Aug 13, 2025 01:30 PM",
    amount: "₦50,000",
    status: "Active",
    role: "Friends",
    phone: "2348123456789",
  },
  {
    id: "3",
    title: "Electricity Bill",
    date: "Jul 13, 2025 04:30 PM",
    amount: "₦70,000",
    status: "inActive",
    role: "Family",
    phone: "2348123456789",
  },
  {
    id: "4",
    title: "Waste Bill",
    date: "Jul 8, 2025 03:15 PM",
    amount: "₦30,000",
    status: "Pending",
    role: "Family",
    phone: "2348123456789",
  },
  {
    id: "5",
    title: "Estate Dues",
    date: "Jul 13, 2025 04:30 PM",
    amount: "₦70,000",
    status: "Active",
    role: "Family",
    phone: "2348123456789",
  },
];

// 💡 helper: convert ₦ string → number
const parseAmount = (amount: string) =>
  parseInt(amount.replace(/[₦,]/g, ""), 10);

const HomeCircle = ({ navigation }: any) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [showDetails, setShowDetails] = useState(false);
  const [startDate, setStartDate] = useState(new Date(2025, 7, 14));
  const [endDate, setEndDate] = useState(new Date(2025, 7, 31));
  const [showDatePicker, setShowDatePicker] = useState<null | "start" | "end">(
    null
  );
  const [activeTab, setActiveTab] = useState<"invite" | "manage">("invite");
  const [amount, setAmount] = useState("");
  const [filterVisibleTwo, setFilterVisibleTwo] = useState(false);
  const [selectedStatus, setSelectedStatus] = useState<string>("All");
  const handleScroll = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
    const offsetX = event.nativeEvent.contentOffset.x;
    const index = Math.round(offsetX / (width * 0.7 + 12));
    setActiveIndex(index);
  };

  // 💰 calculations
  const totalPaid = payments
    .filter((p) => p.status === "Successful")
    .reduce((sum, p) => sum + parseAmount(p.amount), 0);

  const totalBilled = payments
    .filter((p) => p.status === "Overdue" || p.status === "Due Soon")
    .reduce((sum, p) => sum + parseAmount(p.amount), 0);

  const outstandingBalance = payments
    .filter((p) => p.status === "Overdue")
    .reduce((sum, p) => sum + parseAmount(p.amount), 0);

  const frames = [
    {
      id: "1",
      image: imagesAndIcons.frameOne,
      title: "Total Paid",
      value: `₦${totalPaid.toLocaleString()}`,
    },
    {
      id: "2",
      image: imagesAndIcons.frameTwo,
      title: "Total Billed",
      value: `₦${totalBilled.toLocaleString()}`,
    },
    {
      id: "3",
      image: imagesAndIcons.frameThree,
      title: "Outstanding Balance",
      value: `₦${outstandingBalance.toLocaleString()}`,
    },
  ];

  const billIcons: Record<string, any> = {
    "Service Charge": imagesAndIcons.serviceCharge,
    "Water Bill": imagesAndIcons.waterBill,
    "Electricity Bill": imagesAndIcons.electricityBill,
    "Waste Bill": imagesAndIcons.wasteBill,
    "Estate Dues": imagesAndIcons.estateDues,
  };
  const formatDate = (date: Date) =>
    date.toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });

  return (
    <View style={tw`flex-1 bg-white`}>
      <ScrollView style={tw`flex-1 bg-white px-4 pt-12`}>
        {/* Header */}
        <View style={tw`flex-row items-center justify-between mb-8 mt-10`}>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <ArrowLeft size={22} color="#111" />
          </TouchableOpacity>
          <Text style={tw`text-lg font-bold text-gray-900`}>Home Circle</Text>
          <View style={{ width: 22 }} />
        </View>
        <View style={tw`flex-row items-center justify-between px-4 pt-4 pb-2`}>
          {/* Invite Tab */}
          <TouchableOpacity
            onPress={() => setActiveTab("invite")}
            style={tw.style(
              `flex-row items-center justify-center gap-2 rounded-full w-[47%] py-2`,
              activeTab === "invite" ? `bg-[#F24A00]` : `bg-[#EDEDED]/50`
            )}
            activeOpacity={0.7}
          >
            <Image
              source={
                activeTab === "invite"
                  ? imagesAndIcons.familyActive
                  : imagesAndIcons.familyInactive
              }
              style={tw`w-5 h-5`}
              resizeMode="contain"
            />
            <Text
              style={tw.style(
                `text-[16px] font-semibold`,
                activeTab === "invite" ? `text-white` : `text-black`
              )}
            >
              Family
            </Text>
          </TouchableOpacity>

          {/* Manage Tab */}
          <TouchableOpacity
            onPress={() => setActiveTab("manage")}
            style={tw.style(
              `flex-row items-center justify-center gap-2 rounded-full w-[47%] py-2`,
              activeTab === "manage" ? `bg-[#F24A00]` : `bg-[#EDEDED]/50`
            )}
            activeOpacity={0.7}
          >
            <Image
              source={
                activeTab === "manage"
                  ? imagesAndIcons.briefCaseActive
                  : imagesAndIcons.briefCaseInactive
              }
              style={tw`w-5 h-5`}
              resizeMode="contain"
            />
            <Text
              style={tw.style(
                `text-[16px] font-semibold`,
                activeTab === "manage" ? `text-white` : `text-black`
              )}
            >
              Staff
            </Text>
          </TouchableOpacity>
        </View>

        {/* Horizontal Frames */}

        {/* dots */}

        {/* Recent Payments Header */}

        {/* Payments List */}
        <FlatList
          data={payments}
          keyExtractor={(item) => item.id}
          scrollEnabled={false}
          renderItem={({ item }) => (
            <TouchableOpacity
              onPress={() => {
                navigation.navigate("paymentDetails");
              }}
            >
              <View
                style={tw`bg-white border border-gray-200 rounded-xl px-4 py-3 mb-3 mt-2`}
              >
                <View style={tw`flex-row justify-between items-center `}>
                  {/* Left section with avatar + texts */}
                  <View style={tw`flex-row items-center flex-1`}>
                    {/* First letter avatar */}
                    <View
                      style={tw`w-8 h-8 rounded-full bg-gray-200 mr-3 justify-center items-center`}
                    >
                      <Text style={tw`text-sm font-semibold text-gray-700`}>
                        {item.title?.[0] || "?"}
                      </Text>
                    </View>

                    <View style={tw`flex-1`}>
                      {/* Title */}
                      <Text style={tw`text-base font-medium`}>
                        {item.title}
                      </Text>

                      {/* Phone */}
                      <Text style={tw`text-xs text-[#979797] mt-1`}>
                        {item.phone}
                      </Text>

                      {/* Role + Date row */}
                    </View>
                  </View>

                  {/* Right section with pill + amount */}
                  <View style={[tw`items-end ml-3`,{marginTop:-10}]}>
                    <StatusPill status={item.status as Status} />
                  </View>
                </View>
                <View style={tw`flex-row justify-between mt-4`}>
                  <Text style={tw`text-xs text-[#979797]`}>Role: {item.role}</Text>
                  <Text style={tw`text-xs text-[#979797]`}>Date Added: {item.date}</Text>
                </View>
              </View>
            </TouchableOpacity>
          )}
        />
      </ScrollView>
      <TouchableOpacity
        onPress={() => {
          navigation.navigate("addMember");
        }}
        style={tw`absolute bottom-12 right-6 flex-row items-center bg-[#F24A00] px-4 py-3 rounded-full shadow-lg`}
      >
        <Plus size={18} color="#fff" />
        <Text style={tw`ml-2 text-white font-medium`}>Add Member</Text>
      </TouchableOpacity>
    </View>
  );
};

export default HomeCircle;
