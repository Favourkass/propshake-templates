import React, { useCallback, useEffect, useState } from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  Modal,
  Image,
  Platform,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import DateTimePicker from "@react-native-community/datetimepicker";
import tw from "twrnc";

// Replace with your assets import
import { imagesAndIcons } from "../../constants/imagesAndIcons";
import api from "../../constants/api";
import { useFocusEffect } from "@react-navigation/native";

// --- Types ---
type Visitor = {
  id: string;
  name: string;
  status: "Passed" | "Invalid";
  arrivingAt: string;
  location: string;
  code: string;
};

// Utility to format date
const formatDate = (date: Date) =>
  date.toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });

export default function VisitorsLogScreen() {
  const [filterVisible, setFilterVisible] = useState(false);
  const [visitorss, setVisitors] = useState<Record<string, Visitor[]>>({});

  const [loading, setLoading] = useState(false);
  // Filter states
  const [selectedStatus, setSelectedStatus] = useState("All");
  const [startDate, setStartDate] = useState<Date | null>(null);
  const [endDate, setEndDate] = useState<Date | null>(null);

  const [showDatePicker, setShowDatePicker] = useState<"start" | "end" | null>(
    null
  );
  const [appliedFilters, setAppliedFilters] = useState({
    status: "All",
    startDate: null as Date | null,
    endDate: null as Date | null,
  });
  // Filter logic
  const filterVisitors = (list: Visitor[]) => {
    return list.filter((v) => {
      const { status, startDate, endDate } = appliedFilters;

      // Status filter
      const statusMatch =
        status === "All" ||
        (status === "Confirmed" && v.status === "Passed") ||
        (status === "Revoked" && v.status === "Invalid");

      // Date filter (only if set)
      const date = new Date(v.arrivingAt);
      const withinRange =
        (!startDate || date >= startDate) && (!endDate || date <= endDate);

      return statusMatch && withinRange;
    });
  };
  // --- Helper to group visitors by date ---
  const groupVisitorsByDate = (visitors: any[]) => {
    const today = new Date();
    const yesterday = new Date();
    yesterday.setDate(today.getDate() - 1);

    const isSameDay = (d1: Date, d2: Date) =>
      d1.getFullYear() === d2.getFullYear() &&
      d1.getMonth() === d2.getMonth() &&
      d1.getDate() === d2.getDate();

    // dynamic grouped object
    const grouped: Record<string, Visitor[]> = {
      Today: [],
      Yesterday: [],
    };

    visitors.forEach((v) => {
      const createdAt = new Date(v.created_at);

      const mappedVisitor: Visitor = {
        id: v.id.toString(),
        name: v.name || "Unknown",
        status: v.status === "1" ? "Passed" : "Invalid",
        arrivingAt: createdAt.toLocaleString("en-US", {
          month: "short",
          day: "numeric",
          year: "numeric",
          hour: "numeric",
          minute: "2-digit",
        }),
        location: v.address || "No Location",
        code: v.code,
      };

      if (isSameDay(createdAt, today)) {
        grouped.Today.push(mappedVisitor);
      } else if (isSameDay(createdAt, yesterday)) {
        grouped.Yesterday.push(mappedVisitor);
      } else {
        // 👇 use clean formatted date as key
        const dateKey = createdAt.toLocaleDateString("en-US", {
          month: "short",
          day: "numeric",
          year: "numeric",
        });

        if (!grouped[dateKey]) grouped[dateKey] = [];
        grouped[dateKey].push(mappedVisitor);
      }
    });

    return grouped;
  };

  const fetchVisitors = async () => {
    try {
      setLoading(true);

      const query = new URLSearchParams();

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

      if (selectedStatus !== "All") {
        if (selectedStatus === "Pending") query.append("status", "0");
        if (selectedStatus === "Confirmed") query.append("status", "1");
        if (selectedStatus === "Revoked") query.append("status", "2");
      }


      const res = await api.get(
        `/api/estate/security/code/history?${query.toString()}`
      );


      const grouped = groupVisitorsByDate(res.data.data || []);
      setVisitors(grouped);
    } catch (err) {
      console.error("Failed to fetch visitors:", err);
    } finally {
      setLoading(false);
    }
  };

  useFocusEffect(
    useCallback(() => {
      fetchVisitors();
    }, [])
  );

  const renderStatus = (status: Visitor["status"]) => {
    if (status === "Passed") {
      return (
        <View
          style={tw`px-2 py-1 rounded-full bg-[#5FCE551A] flex-row items-center`}
        >
          <Ionicons name="checkmark-circle" size={14} color="#5FCE55" />
          <Text style={tw`ml-1 text-xs font-semibold text-[#5FCE55]`}>
            Confirmed
          </Text>
        </View>
      );
    }
    return (
      <View
        style={tw`px-2 py-1 rounded-full bg-[#EB001B1A] flex-row items-center`}
      >
        <Ionicons name="close-circle" size={14} color="#EB001B" />
        <Text style={tw`ml-1 text-xs font-semibold text-[#EB001B]`}>
          Revoked
        </Text>
      </View>
    );
  };

  const renderVisitorCard = (v: Visitor) => (
    <View
      key={v.id}
      style={tw`bg-white border border-gray-200 rounded-xl p-4 mb-3`}
    >
      {/* Top Row: Name + Status */}
      <View style={tw`flex-row justify-between items-center mb-2`}>
        <Text style={tw`text-base font-semibold`}>{v.name}</Text>
        {renderStatus(v.status)}
      </View>

      {/* Date */}
      <Text style={tw`text-gray-500 text-sm mb-2`}>{v.arrivingAt}</Text>

      {/* Location + Code in same row */}
      <View style={tw`flex-row justify-between items-center`}>
        <Text style={tw`text-gray-700 text-sm`}>{v.location}</Text>
        <TouchableOpacity
          style={tw`border border-[#364675] rounded-full px-4 py-1`}
        >
          <Text style={tw`text-[#364675] font-semibold text-sm`}>{v.code}</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={tw`flex-1 bg-[#F8F8F8]`}>
      {/* Header */}
      <View
        style={tw`flex-row justify-between items-center p-4 border-b border-gray-200`}
      >
        <Text style={tw`text-lg font-bold`}>Visitors Log</Text>
        <TouchableOpacity
          style={tw`p-2`}
          onPress={() => setFilterVisible(true)}
        >
          <Ionicons name="options-outline" size={22} color="#364675" />
        </TouchableOpacity>
      </View>

      {/* Scrollable List */}
      {/* Scrollable List */}
      <ScrollView style={tw`p-4`}>
        {Object.values(visitorss).every((list) => list.length === 0) ? (
          <View style={tw`flex-1 justify-center items-center mt-20`}>
            <Text style={tw`text-gray-500 text-base`}>No visitor data</Text>
          </View>
        ) : (
          Object.entries(visitorss).map(([section, list]) => (
            <View key={section} style={tw`mb-4`}>
              <Text style={tw`text-gray-500 font-semibold mb-2`}>
                {section}
              </Text>
              {list.map(renderVisitorCard)}
            </View>
          ))
        )}
      </ScrollView>

      {/* Filter Modal */}
      <Modal visible={filterVisible} transparent animationType="fade">
        <View style={tw`flex-1 bg-black/40 justify-center items-center`}>
          <View style={tw`bg-white w-11/12 rounded-2xl p-5`}>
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
                value={
                  (showDatePicker === "start" ? startDate : endDate) ||
                  new Date()
                }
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
              {/* Apply */}
              <TouchableOpacity
                style={tw`flex-1 bg-[#F24A00] py-3 rounded-full mr-2`}
                onPress={() => {
                  setAppliedFilters({
                    status: selectedStatus,
                    startDate,
                    endDate,
                  });
                  fetchVisitors();
                  setFilterVisible(false);
                }}
              >
                <Text style={tw`text-white text-center font-bold`}>Apply</Text>
              </TouchableOpacity>

              {/* Clear */}
              <TouchableOpacity
                style={tw`flex-1 bg-gray-200 py-3 rounded-full ml-2`}
                onPress={() => {
                  setSelectedStatus("All");
                  setStartDate(null);
                  setEndDate(null);
                  setAppliedFilters({
                    status: "All",
                    startDate: null,
                    endDate: null,
                  });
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
