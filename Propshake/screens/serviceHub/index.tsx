// screens/UtilitiesScreen.tsx
import React, { useState } from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  FlatList,
  Modal,
  Image,
  Platform,
} from "react-native";
import tw from "twrnc";
import { ArrowLeft, Plus, Filter } from "lucide-react-native";
import DateTimePicker from "@react-native-community/datetimepicker";
import { Ionicons } from "@expo/vector-icons";
import { imagesAndIcons } from "../../constants/imagesAndIcons";

// Ticket status pills
// Ticket status pills with dot
const StatusPill = ({ status }: { status: string }) => {
  const styles: Record<string, { bg: string; text: string; dot: string }> = {
    Open: { bg: "#22C55E1A", text: "#16A34A", dot: "#16A34A" },
    "In Progress": { bg: "#FFCA501A", text: "#A07100", dot: "#FFCA50" },
    Closed: { bg: "#E5E7EB", text: "#6B7280", dot: "#6B7280" },
  };

  const { bg, text, dot } = styles[status] || {
    bg: "#E5E7EB",
    text: "#6B7280",
    dot: "#6B7280",
  };

  return (
    <View
      style={tw.style("px-2 py-0.5 rounded-full flex-row items-center", {
        backgroundColor: bg,
      })}
    >
      {/* Dot */}
      <View
        style={{
          width: 6,
          height: 6,
          borderRadius: 9999,
          backgroundColor: dot,
          marginRight: 4,
        }}
      />
      {/* Status Text */}
      <Text style={[tw`text-[11px] font-medium`, { color: text }]}>
        {status}
      </Text>
    </View>
  );
};

const tickets = [
  {
    id: "1",
    title: "Leaking faucet in the kitchen",
    date: "Aug 15, 2025",
    status: "In Progress",
  },
  {
    id: "2",
    title: "Broken window in the living room",
    date: "Aug 1, 2025",
    status: "Open",
  },
  {
    id: "3",
    title: "Clogged toilet in the restroom",
    date: "Jul 8, 2025",
    status: "Closed",
  },
  {
    id: "4",
    title: "Faulty electrical outlet",
    date: "Jun 5, 2025",
    status: "Closed",
  },
];

const ServiceHubHome = ({ navigation }: any) => {
  const [filterVisible, setFilterVisible] = useState(false);
  const [startDate, setStartDate] = useState(new Date(2025, 7, 14));
  const [endDate, setEndDate] = useState(new Date(2025, 7, 31));
  const [showDatePicker, setShowDatePicker] = useState<null | "start" | "end">(
    null
  );
  const [selectedStatus, setSelectedStatus] = useState<string>("All");

  const formatDate = (date: Date) =>
    date.toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });

  return (
    <View style={tw`flex-1 bg-white`}>
      {/* Main ScrollView */}
      <ScrollView style={tw`px-4 pt-12`}>
        {/* Header */}
        <View style={tw`flex-row items-center justify-between mb-6 mt-10`}>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <ArrowLeft size={22} color="#111" />
          </TouchableOpacity>
          <Text style={tw`text-lg font-bold text-gray-900`}>Service Hub</Text>
          <TouchableOpacity onPress={() => setFilterVisible(true)}>
            <Image source={imagesAndIcons.filtersIcon} style={tw`h-6 w-6`} />
          </TouchableOpacity>
        </View>

        {/* My Tickets Header */}
        <Text style={tw`text-lg font-semibold mb-4`}>My Tickets</Text>

        {/* Ticket List */}
        <FlatList
          data={tickets}
          keyExtractor={(item) => item.id}
          scrollEnabled={false}
          renderItem={({ item }) => (
            <TouchableOpacity onPress={()=>{
                navigation.navigate('ticketDetails')
            }}>
              <View
                style={tw`flex-row justify-between items-center bg-white border border-gray-200 rounded-xl px-4 py-3 mb-3`}
              >
                <View style={tw`flex-1`}>
                  <Text style={tw`text-base font-medium`}>{item.title}</Text>
                  <Text style={tw`text-xs text-gray-500 mt-1`}>
                    {item.date}
                  </Text>
                </View>
                <StatusPill status={item.status} />
              </View>
            </TouchableOpacity>
          )}
        />
      </ScrollView>

      {/* Floating Create Ticket Button */}
      <TouchableOpacity
        onPress={() => navigation.navigate("createTicket")}
        style={tw`absolute bottom-12 right-6 flex-row items-center bg-[#F24A00] px-4 py-3 rounded-full shadow-lg`}
      >
        <Plus size={18} color="#fff" />
        <Text style={tw`ml-2 text-white font-medium`}>Create Ticket</Text>
      </TouchableOpacity>

      {/* Filter Modal */}
      <Modal
        visible={filterVisible}
        transparent
        animationType="slide"
        onRequestClose={() => setFilterVisible(false)}
      >
        <View style={tw`flex-1 justify-end bg-black/40`}>
          <View style={tw`bg-white w-full rounded-t-2xl p-5`}>
            {/* Header */}
            <View style={tw`flex-row justify-between items-center mb-4`}>
              <Text style={tw`text-lg font-bold`}>Filters</Text>
              <TouchableOpacity onPress={() => setFilterVisible(false)}>
                <Ionicons name="close" size={22} />
              </TouchableOpacity>
            </View>

            {/* Date Range */}
            <Text style={tw`text-sm mb-2`}>Date Range</Text>
            <View style={tw`flex-row justify-between mb-4`}>
              <TouchableOpacity
                onPress={() => setShowDatePicker("start")}
                style={tw`flex-1 border border-gray-300 p-3 rounded-lg mr-2 flex-row justify-between items-center`}
              >
                <Text style={tw`text-gray-600`}>{formatDate(startDate)}</Text>
                <Image
                  source={imagesAndIcons.calendarColored}
                  style={tw`h-5 w-5`}
                />
              </TouchableOpacity>

              <TouchableOpacity
                onPress={() => setShowDatePicker("end")}
                style={tw`flex-1 border border-gray-300 p-3 rounded-lg ml-2 flex-row justify-between items-center`}
              >
                <Text style={tw`text-gray-600`}>{formatDate(endDate)}</Text>
                <Image
                  source={imagesAndIcons.calendarColored}
                  style={tw`h-5 w-5`}
                />
              </TouchableOpacity>
            </View>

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

            {/* Status Filter */}
            <Text style={tw`text-sm mb-2`}>Status</Text>
            <View style={tw`flex-row mb-6 flex-wrap`}>
              {["All", "Open", "In Progress", "Closed"].map((s) => {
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
                      style={tw.style(
                        "text-sm",
                        isActive ? "text-white font-semibold" : "text-gray-600"
                      )}
                    >
                      {s}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>

            {/* Buttons */}
            <View style={tw`flex-row justify-between`}>
              <TouchableOpacity
                style={tw`flex-1 bg-[#F24A00] py-3 rounded-full mr-2 items-center`}
              >
                <Text style={tw`text-white font-bold`}>Apply</Text>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={() => setSelectedStatus("All")}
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
    </View>
  );
};

export default ServiceHubHome;
