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
import PaymentDetailsBottomSheet from "./paymentDetailsModal";
import DateTimePicker from "@react-native-community/datetimepicker";
import { Ionicons } from "@expo/vector-icons";
import DynamicInput from "../../components/Input";
import api from "../../constants/api";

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
    title: "Service Charge",
    date: "Aug 15, 2025 12:30 AM",
    amount: "₦150,000",
    status: "Due Soon",
  },
  {
    id: "2",
    title: "Water Bill",
    date: "Aug 13, 2025 01:30 PM",
    amount: "₦50,000",
    status: "Overdue",
  },
  {
    id: "3",
    title: "Electricity Bill",
    date: "Jul 13, 2025 04:30 PM",
    amount: "₦70,000",
    status: "Successful",
  },
  {
    id: "4",
    title: "Waste Bill",
    date: "Jul 8, 2025 03:15 PM",
    amount: "₦30,000",
    status: "Successful",
  },
  {
    id: "5",
    title: "Estate Dues",
    date: "Jul 13, 2025 04:30 PM",
    amount: "₦70,000",
    status: "Successful",
  },
];

// 💡 helper: convert ₦ string → number
const parseAmount = (amount: string) =>
  parseInt(amount.replace(/[₦,]/g, ""), 10);

const UtilitiesScreen = ({ navigation }: any) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [showDetails, setShowDetails] = useState(false);
  const [startDate, setStartDate] = useState(new Date(2025, 7, 14));
  const [endDate, setEndDate] = useState(new Date(2025, 7, 31));
  const [showDatePicker, setShowDatePicker] = useState<null | "start" | "end">(
    null
  );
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
const fetchGuests = async () => {
    try {
      const res = await api.get("/api/resident/all/guests"); // replace with your API
      const data = await res.data.data;
     
    } catch (error) {
      console.error("Error fetching guests:", error);
    }
  };
  // Filter logic for payments list
  const filteredPayments = payments.filter((p) => {
    if (activeIndex === 0) return p.status === "Successful";
    if (activeIndex === 1)
      return p.status === "Overdue" || p.status === "Due Soon";
    if (activeIndex === 2) return p.status === "Overdue";
    return true;
  });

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
    <ScrollView style={tw`flex-1 bg-white px-4 pt-12`}>
      {/* Header */}
      <Text style={tw`text-xl font-bold mb-4`}>Utilities</Text>

      {/* Horizontal Frames */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={tw`mb-4`}
        contentContainerStyle={tw`pl-1 pr-4`}
        onScroll={handleScroll}
        scrollEventThrottle={16}
        pagingEnabled // snap to card
      >
        {frames.map((frame) => (
          <View
            key={frame.id}
            style={[
              tw`mr-3 overflow-hidden rounded-xl`,
              { width: width * 0.7, height: 130 },
            ]}
          >
            <ImageBackground
              source={frame.image}
              resizeMode="cover"
              style={tw`flex-1 p-4`}
              imageStyle={tw`rounded-xl`}
            >
              <View style={tw`flex-row justify-between`}>
                <Text style={tw`text-white text-xs`}>{frame.title}</Text>
                <Text style={tw`text-white text-xs`}>July 2025</Text>
              </View>
              <Text style={tw`text-white text-xl font-semibold mt-3`}>
                {frame.value}
              </Text>
            </ImageBackground>
          </View>
        ))}
      </ScrollView>

      {/* dots */}
      <View style={tw`flex-row justify-center items-center mb-4`}>
        {frames.map((_, index) => (
          <View
            key={index}
            style={[
              tw`rounded-full mx-1`,
              {
                width: 10,
                height: 10,
                backgroundColor: index === activeIndex ? "#F24A00" : "#EEEEEE",
              },
            ]}
          />
        ))}
      </View>

      {/* Recent Payments Header */}
      <View style={tw`flex-row justify-between items-center mb-4`}>
        <Text style={tw`text-base`}>Recent Payments</Text>
      </View>

      {/* Payments List */}
      <FlatList
        data={filteredPayments}
        keyExtractor={(item) => item.id}
        scrollEnabled={false}
        renderItem={({ item }) => {
          const isOverdue = item.status === "Overdue";

          return (
            <TouchableOpacity
              onPress={() => {
                navigation.navigate("paymentDetails");
              }}
            >
              <View
                style={tw`flex-row justify-between items-center bg-white border border-gray-200 rounded-xl px-4 py-3 mb-3`}
              >
                {/* Left: icon + title + date (and pill only if overdue) */}
                <View style={tw`flex-row items-center flex-1`}>
                  <Image
                    source={billIcons[item.title]}
                    style={tw`w-6 h-6 mr-3`}
                    resizeMode="contain"
                  />
                  <View>
                    <Text style={tw`text-base font-medium`}>{item.title}</Text>
                    <View style={tw`flex-row items-center mt-1`}>
                      {isOverdue && <Pill status={item.status as Status} />}
                      <Text style={tw`text-xs text-[#979797] ml-2`}>
                        {item.date}
                      </Text>
                    </View>
                  </View>
                </View>

                {/* Right: amount + either Pay button (if overdue) OR Pill (if not overdue) */}
                <View style={tw`items-end`}>
                  <Text style={tw`text-base font-semibold mb-1`}>
                    {item.amount}
                  </Text>

                  {isOverdue ? (
                    <TouchableOpacity
                      style={tw`bg-[#F24A00] px-3 py-1 rounded-full`}
                      onPress={() => console.log("Pay", item.title)}
                    >
                      <Text style={tw`text-white text-xs`}>Pay</Text>
                    </TouchableOpacity>
                  ) : (
                    <Pill status={item.status as Status} />
                  )}
                </View>
              </View>
            </TouchableOpacity>
          );
        }}
      />

      <PaymentDetailsBottomSheet
        visible={showDetails}
        onClose={() => setShowDetails(false)}
        paymentDetails={{
          id: "#123456",
          amount: "₦150,000",
          date: "Aug 15, 2025, 12:30 AM",
          billType: "Service Charge",
        }}
      />
      <Modal
        visible={filterVisibleTwo}
        transparent
        animationType="slide" // slide up from bottom
        onRequestClose={() => setFilterVisibleTwo(false)}
      >
        <View style={tw`flex-1 justify-end bg-black/40`}>
          {/* Bottom Sheet */}
          <View style={tw`bg-white w-full rounded-t-2xl p-5`}>
            {/* Header */}
            <View style={tw`flex-row justify-between items-center mb-4`}>
              <Text style={tw`text-lg font-bold`}>Filters</Text>
              <TouchableOpacity onPress={() => setFilterVisibleTwo(false)}>
                <Ionicons name="close" size={22} />
              </TouchableOpacity>
            </View>

            {/* Date Range */}
            <Text style={tw`text-sm mb-2`}>Date Range</Text>
            <View style={tw`flex-row justify-between mb-4`}>
              {/* Start Date */}
              <TouchableOpacity
                onPress={() => setShowDatePicker("start")}
                style={tw`flex-1 border border-gray-300 p-3 rounded-lg mr-2 flex-row justify-between items-center`}
              >
                <Text style={tw`text-gray-600`}>{formatDate(startDate)}</Text>
                <Image
                  source={imagesAndIcons.calendarColored}
                  style={tw`h-5 w-5 ml-2`}
                />
              </TouchableOpacity>

              {/* End Date */}
              <TouchableOpacity
                onPress={() => setShowDatePicker("end")}
                style={tw`flex-1 border border-gray-300 p-3 rounded-lg ml-2 flex-row justify-between items-center`}
              >
                <Text style={tw`text-gray-600`}>{formatDate(endDate)}</Text>
                <Image
                  source={imagesAndIcons.calendarColored}
                  style={tw`h-5 w-5 ml-2`}
                />
              </TouchableOpacity>
            </View>

            {/* Date Picker */}
            {showDatePicker && (
              <DateTimePicker
                value={showDatePicker === "start" ? startDate : endDate}
                mode="date"
                display={Platform.OS === "ios" ? "inline" : "default"}
                onChange={(event, selectedDate) => {
                  const pickerType = showDatePicker;
                  setShowDatePicker(null);
                  if (selectedDate) {
                    if (pickerType === "start") {
                      setStartDate(selectedDate);
                    } else {
                      setEndDate(selectedDate);
                    }
                  }
                }}
              />
            )}

            {/* Status */}
            <DynamicInput
              label="Amount"
              placeholder="Enter Amount"
              value={amount}
              onChangeText={setAmount}
              type="text"
            />
            <Text style={tw`text-sm mb-2`}>Category</Text>
            <View style={tw`flex-row mb-6 flex-wrap`}>
              {["All", "Electricity", "Water", "Waste", "Service"].map((s) => {
                const isActive = selectedStatus === s;
                return (
                  <TouchableOpacity
                    key={s}
                    onPress={() => setSelectedStatus(s)}
                    style={tw.style(
                      "px-3 py-1 mr-2 mb-2 rounded-full border",
                      isActive
                        ? "bg-[#F24A00] border-0"
                        : "border-gray-300 bg-white"
                    )}
                  >
                    <Text
                      style={[
                        tw.style(
                          "text-sm",
                          isActive
                            ? "text-white font-semibold"
                            : "text-gray-600"
                        ),
                        { fontSize: 12.6 },
                      ]}
                    >
                      {s}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>
            {/* Buttons */}
            <View style={tw`flex-row justify-between`}>
              {/* Apply button */}
              <TouchableOpacity
                style={tw`flex-1 bg-[#F24A00] py-3 rounded-full mr-2 items-center`}
              >
                <Text style={tw`text-white font-bold`}>Apply</Text>
              </TouchableOpacity>

              {/* Clear button */}
              <TouchableOpacity
                onPress={() => {
                  setSelectedStatus("All");
                  setStartDate(new Date(2025, 7, 14));
                  setEndDate(new Date(2025, 7, 31));
                }}
                style={tw`flex-1 ml-2`}
              >
                <View
                  style={tw.style("rounded-full items-center", {
                    backgroundColor: "#EDEDED80",
                    paddingVertical: 12,
                  })}
                >
                  <Text style={[tw`font-bold`, { color: "#979797" }]}>
                    Clear
                  </Text>
                </View>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </ScrollView>
  );
};

export default UtilitiesScreen;
