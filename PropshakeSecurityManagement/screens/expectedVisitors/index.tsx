import React, { useCallback, useEffect, useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  Modal,
  SafeAreaView,
  Image,
  Platform,
} from "react-native";
import tw from "twrnc";
import { Ionicons } from "@expo/vector-icons";
import DateTimePicker from "@react-native-community/datetimepicker";
import { imagesAndIcons } from "../../constants/imagesAndIcons";
import api from "../../constants/api";
import { isToday, isTomorrow, parseISO, format } from "date-fns";
import { useFocusEffect } from "@react-navigation/native";

function normalizeVisitors(data: any[]) {
  const groups: {
    today: any[];
    tomorrow: any[];
    others: Record<string, any[]>;
  } = { today: [], tomorrow: [], others: {} };

  data.forEach((v) => {
    // Some records have null start_at — skip grouping but keep visible
    const startDate = v.start_at || v.date ? new Date(v.start_at) : null;

    // Normalize status
    let statusText = "";
    switch (v.status) {
      case "0":
        statusText = "Pending";
        break;
      case "1":
        statusText = "Confirmed";
        break;
      case "2":
        statusText = "Revoked";
        break;
      default:
        statusText = "";
    }

    const normalized = {
      id: v.id,
      name: v.name ?? "Unknown",
      code: v.code,
      status: statusText,
      arrivingAt: v.time ?? "",
    };

    if (!startDate) {
      // If no date, throw it in "others" under "Unscheduled"
      if (!groups.others["Unscheduled"]) groups.others["Unscheduled"] = [];
      groups.others["Unscheduled"].push(normalized);
      return;
    }

    if (isToday(startDate)) {
      groups.today.push(normalized);
    } else if (isTomorrow(startDate)) {
      groups.tomorrow.push(normalized);
    } else {
      const label = format(startDate, "MMMM d, yyyy"); // e.g. Aug 25, 2025
      if (!groups.others[label]) groups.others[label] = [];
      groups.others[label].push(normalized);
    }
  });

  return groups;
}

type Visitor = {
  id: string;
  name: string;
  status: "Pending" | "Revoked" | "Confirmed";
  arrivingAt: string;
  code: string;
};

export default function ExpectedVisitorsScreen() {
  const [filterVisible, setFilterVisible] = useState(false);

  // Date states
  const [startDate, setStartDate] = useState<Date | null>(null);
  const [endDate, setEndDate] = useState<Date | null>(null);
  const [showDatePicker, setShowDatePicker] = useState<null | "start" | "end">(
    null
  );
  const [visitorss, setVisitorss] = useState<any>([]);
  // Status filter state
  const [selectedStatus, setSelectedStatus] = useState<string>("All");

  const formatDate = (date: Date) =>
    date.toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });

  const fetchVisitors = async () => {
    try {
      const query = new URLSearchParams();

      // only add if chosen
      if (startDate) {
        query.append(
          "from",
          `${startDate.getFullYear()}-${String(startDate.getMonth() + 1).padStart(2, "0")}-${String(
            startDate.getDate()
          ).padStart(
            2,
            "0"
          )} ${String(startDate.getHours()).padStart(2, "0")}:${String(
            startDate.getMinutes()
          ).padStart(
            2,
            "0"
          )}:${String(startDate.getSeconds()).padStart(2, "0")}`
        );
      }

      if (endDate) {
        query.append(
          "to",
          `${endDate.getFullYear()}-${String(endDate.getMonth() + 1).padStart(2, "0")}-${String(
            endDate.getDate()
          ).padStart(
            2,
            "0"
          )} ${String(endDate.getHours()).padStart(2, "0")}:${String(
            endDate.getMinutes()
          ).padStart(2, "0")}:${String(endDate.getSeconds()).padStart(2, "0")}`
        );
      }

      // only add if not "All"
      if (selectedStatus !== "All") {
        if (selectedStatus === "Pending") query.append("status", "0");
        if (selectedStatus === "Confirmed") query.append("status", "1");
        if (selectedStatus === "Revoked") query.append("status", "2");
      }

      // console.log("🔍 Final Query:", query.toString());

      const response = await api.get(
        `/api/estate/security/validate/today?${query.toString()}`
      );


      const grouped = normalizeVisitors(response.data.data);
      setVisitorss(grouped);
    } catch (error) {
      console.error("❌ Error fetching visitors:", error);
    }
  };

  // 🟢 Refetch whenever filters change
  useFocusEffect(
    useCallback(() => {
      fetchVisitors();
    }, [])
  );

  const renderStatus = (status: Visitor["status"]) => {
    switch (status) {
      case "Pending":
        return (
          <View
            style={tw`flex-row items-center px-2 py-0.5 rounded-full bg-[#FDA8031A]`}
          >
            <View style={tw`w-2 h-2 rounded-full bg-[#FDA803] mr-1`} />
            <Text style={tw`text-xs font-medium text-[#FDA803]`}>Pending</Text>
          </View>
        );
      case "Revoked":
        return (
          <View
            style={tw`flex-row items-center px-2 py-0.5 rounded-full bg-[#EB001B1A]`}
          >
            <View style={tw`w-2 h-2 rounded-full bg-[#EB001B] mr-1`} />
            <Text style={tw`text-xs font-medium text-[#EB001B]`}>Revoked</Text>
          </View>
        );
      case "Confirmed":
        return (
          <View
            style={tw`flex-row items-center px-2 py-0.5 rounded-full bg-[#5FCE551A]`}
          >
            <Ionicons name="checkmark-circle" size={14} color="#5FCE55" />
            <Text style={tw`text-xs font-medium text-[#5FCE55] ml-1`}>
              Confirmed
            </Text>
          </View>
        );
    }
  };
  const VisitorCard = ({ v }: any) => (
    <View style={tw`bg-white border border-gray-200 rounded-xl p-3 mb-3`}>
      <View style={tw`flex-row justify-between items-center mb-1`}>
        <Text style={tw`text-base font-semibold`}>{v.name}</Text>
        {renderStatus(v.status)}
      </View>
      <Text style={tw`text-gray-500 text-sm mb-2 mt-2`}>
        Arriving {v.arrivingAt}
      </Text>
      <View
        style={tw`border rounded-md px-3 py-2 w-full border-[#364675] bg-[#D6DAE366] mt-2`}
      >
        <Text style={tw`text-center font-medium text-[#364675]`}>{v.code}</Text>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={tw`flex-1 bg-[#F8F8F8]`}>
      {/* Header */}
      <View
        style={tw`flex-row justify-between items-center p-4 border-b border-gray-200`}
      >
        <Text style={tw`text-lg font-bold`}>Expected Visitors</Text>
        <TouchableOpacity
          onPress={() => setFilterVisible(true)}
          style={tw`bg-[#F24A00]/10 px-3 py-1 rounded-full`}
        >
          <Image source={imagesAndIcons.Frame} style={tw`h-6 w-6`} />
        </TouchableOpacity>
      </View>

      <ScrollView style={tw`p-4`}>
        {!visitorss?.today?.length &&
        !visitorss?.tomorrow?.length &&
        (!visitorss?.others ||
          Object.values(visitorss.others).every(
            (list) => list.length === 0
          )) ? (
          <View style={tw`flex-1 justify-center items-center mt-20`}>
            <Text style={tw`text-gray-500 text-base`}>No data available</Text>
          </View>
        ) : (
          <>
            {/* Today Section */}
            {visitorss?.today?.length > 0 && (
              <>
                <Text style={tw`text-gray-500 font-semibold mb-2`}>Today</Text>
                {visitorss.today.map((v: any) => (
                  <VisitorCard key={v.id} v={v} />
                ))}
              </>
            )}

            {/* Tomorrow Section */}
            {visitorss?.tomorrow?.length > 0 && (
              <>
                <Text style={tw`text-gray-500 font-semibold mb-2 mt-4`}>
                  Tomorrow
                </Text>
                {visitorss.tomorrow.map((v: any) => (
                  <VisitorCard key={v.id} v={v} />
                ))}
              </>
            )}

            {/* Others Section */}
            {visitorss?.others &&
              Object.entries(visitorss.others).map(([label, list]) =>
                (list as any[])?.length > 0 ? (
                  <View key={label} style={tw`mt-4`}>
                    <Text style={tw`text-gray-500 font-semibold mb-2`}>
                      {label}
                    </Text>
                    {(list as any[]).map((v: any) => (
                      <VisitorCard key={v.id} v={v} />
                    ))}
                  </View>
                ) : null
              )}
          </>
        )}
      </ScrollView>

      {/* Filter Modal */}
      <Modal
        visible={filterVisible}
        transparent
        animationType="slide" // slide up from bottom
        onRequestClose={() => setFilterVisible(false)}
      >
        <View style={tw`flex-1 justify-end bg-black/40`}>
          {/* Bottom Sheet */}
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
              {/* Start Date */}
              <TouchableOpacity
                onPress={() => setShowDatePicker("start")}
                style={tw`flex-1 border border-gray-300 p-3 rounded-lg mr-2 flex-row justify-between items-center`}
              >
                <Text style={tw`text-gray-600`}>
                  {startDate ? formatDate(startDate) : "Start Date"}
                </Text>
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
                <Text style={tw`text-gray-600`}>
                  {endDate ? formatDate(endDate) : "End Date"}
                </Text>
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
            <Text style={tw`text-sm mb-2`}>Status</Text>
            <View style={tw`flex-row mb-6 flex-wrap`}>
              {["All", "Pending", "Revoked", "Confirmed"].map((s) => {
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
                onPress={() => {
                  setFilterVisible(false);
                  fetchVisitors()
                }}
                style={tw`flex-1 bg-[#F24A00] py-3 rounded-full mr-2`}
              >
                <Text style={tw`text-white text-center font-bold`}>Apply</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={tw`flex-1 bg-gray-200 py-3 rounded-full ml-2`}
                onPress={() => {
                  setSelectedStatus("All");
                  setStartDate(null);
                  setEndDate(null);
                  setFilterVisible(false);
                }}
              >
                <Text style={tw`text-gray-700 text-center font-bold`}>
                  Clear
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}
