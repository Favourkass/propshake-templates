import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  TextInput,
  FlatList,
  Modal,
  Pressable,
  ScrollView,
  SafeAreaView,
  Image,
} from "react-native";
import tw from "twrnc";
import { Ionicons } from "@expo/vector-icons";
import DynamicInput from "../../components/Input"; // your reusable input
import DynamicButton from "../../components/button";
import { imagesAndIcons } from "../../constants/imagesAndIcons";

const AddMemberScreen = () => {
  const [role, setRole] = useState<string | null>(null);
  const [accessType, setAccessType] = useState<string | null>(null);
  const [dayType, setDayType] = useState<string | null>(null);
  const [timeType, setTimeType] = useState<string | null>(null);

  const [isVisible, setIsVisible] = useState(false);
  const [activeSelect, setActiveSelect] = useState<null | string>(null);

  const [search, setSearch] = useState("");

  const openSheet = (type: string) => {
    setActiveSelect(type);
    setIsVisible(true);
  };
  const closeSheet = () => {
    setIsVisible(false);
    setSearch("");
  };

  // Dropdown Data
  const roles = [
    { id: "family", name: "Family" },
    { id: "staff", name: "Staff" },
  ];
  const accessTypes = [
    { id: "recurring", name: "Recurring Access" },
    { id: "unlimited", name: "Unlimited Access" },
  ];
  const times = [
    { id: "morning", name: "7AM - 12PM" },
    { id: "afternoon", name: "12PM - 6PM" },
    { id: "evening", name: "6PM - 11PM" },
    { id: "custom", name: "Custom" },
  ];
  const days = [
    { id: "weekdays", name: "Weekdays" },
    { id: "weekends", name: "Weekends" },
    { id: "custom", name: "Custom" },
  ];

  const getData = () => {
    switch (activeSelect) {
      case "role":
        return roles;
      case "access":
        return accessTypes;
      case "time":
        return times;
      case "day":
        return days;
      default:
        return [];
    }
  };

  const renderItem = ({ item }: any) => {
    const selected =
      (activeSelect === "role" && role === item.id) ||
      (activeSelect === "access" && accessType === item.id) ||
      (activeSelect === "time" && timeType === item.id) ||
      (activeSelect === "day" && dayType === item.id);

    return (
      <TouchableOpacity
        onPress={() => {
          if (activeSelect === "role") setRole(item.id);
          if (activeSelect === "access") setAccessType(item.id);
          if (activeSelect === "time") setTimeType(item.id);
          if (activeSelect === "day") setDayType(item.id);
          closeSheet();
        }}
        style={tw`flex-row items-center border border-[#E6E8F2] rounded-lg px-3 py-4 mb-3`}
      >
        <Text style={tw`flex-1 text-base text-gray-800`}>{item.name}</Text>
        {selected ? (
          <Image source={imagesAndIcons.Checkbox} style={tw`h-5 w-5`} />
        ) : (
          <Image source={imagesAndIcons.uncheck} style={tw`h-5 w-5`} />
        )}
      </TouchableOpacity>
    );
  };

  return (
    <View style={tw`flex-1 bg-white`}>
      <ScrollView
        style={tw`flex-1 px-5`}
        contentContainerStyle={tw`pb-32`} // padding so content isn't hidden behind button
      >
        <SafeAreaView>
          {/* Header */}
          <View style={tw`flex-row items-center justify-between mb-6 mt-4`}>
            <TouchableOpacity onPress={() => navigation.goBack()}>
              <Image
                source={imagesAndIcons.arrowLeft}
                style={tw`w-6 h-6`}
                resizeMode="contain"
              />
            </TouchableOpacity>

            <Text style={tw`text-xl font-bold text-center flex-1`}>
              Add Member
            </Text>

            <View style={tw`w-6`} />
          </View>

          {/* Full Name */}
          <Text style={tw`mb-2`}>Full Name</Text>
          <DynamicInput placeholder="Enter full name" />

          {/* Role */}
          <Text style={tw`mb-2 mt-4`}>Role</Text>
          <TouchableOpacity
            style={tw`border border-gray-300 rounded-lg px-4 py-4 mb-4 flex-row justify-between items-center`}
            onPress={() => openSheet("role")}
          >
            <Text style={tw`text-gray-700`}>
              {role ? roles.find((r) => r.id === role)?.name : "Select Role"}
            </Text>
            <Ionicons name="chevron-down" size={18} color="#888" />
          </TouchableOpacity>

          {/* Phone Number */}
          <Text style={tw`mb-2`}>Phone Number</Text>
          <DynamicInput
            placeholder="Enter phone number"
            keyboardType="phone-pad"
          />

          {/* Access Type */}
          <Text style={tw`mb-2 mt-4`}>Access Type</Text>
          <TouchableOpacity
            style={tw`border border-gray-300 rounded-lg px-4 py-4 mb-4 flex-row justify-between items-center`}
            onPress={() => openSheet("access")}
          >
            <Text style={tw`text-gray-700`}>
              {accessType
                ? accessTypes.find((a) => a.id === accessType)?.name
                : "Select Access Type"}
            </Text>
            <Ionicons name="chevron-down" size={18} color="#888" />
          </TouchableOpacity>

          {/* If recurring, show more fields */}
          {accessType === "recurring" && (
            <>
              {/* Time */}
              <Text style={tw`mb-2 mt-4`}>Select Time</Text>
              <TouchableOpacity
                style={tw`border border-gray-300 rounded-lg px-4 py-4 mb-4 flex-row justify-between items-center`}
                onPress={() => openSheet("time")}
              >
                <Text style={tw`text-gray-700`}>
                  {timeType
                    ? times.find((t) => t.id === timeType)?.name
                    : "Select Time"}
                </Text>
                <Ionicons name="chevron-down" size={18} color="#888" />
              </TouchableOpacity>

              {timeType === "custom" && (
                <DynamicInput placeholder="Enter custom time" label="Custom" />
              )}

              {/* Days */}
              <Text style={tw`mb-2 mt-4`}>Select Day</Text>
              <TouchableOpacity
                style={tw`border border-gray-300 rounded-lg px-4 py-4 mb-4 flex-row justify-between items-center`}
                onPress={() => openSheet("day")}
              >
                <Text style={tw`text-gray-700`}>
                  {dayType
                    ? days.find((d) => d.id === dayType)?.name
                    : "Select Day"}
                </Text>
                <Ionicons name="chevron-down" size={18} color="#888" />
              </TouchableOpacity>

              {dayType === "custom" && (
                <DynamicInput placeholder="Enter custom days" 
                label="Custom"/>
              )}
            </>
          )}
        </SafeAreaView>
      </ScrollView>

      {/* Fixed Bottom Button */}
      <View
        style={tw`absolute bottom-0 left-0 right-0 p-5 bg-white border-t border-gray-200`}
      >
        <DynamicButton text="Add Member" onPress={() => {}} />
      </View>

      {/* Dropdown Modal */}
      <Modal
        visible={isVisible}
        transparent
        animationType="slide"
        onRequestClose={closeSheet}
      >
        <Pressable style={tw`flex-1 bg-black/40`} onPress={closeSheet}>
          <View style={tw`mt-auto bg-white rounded-t-2xl p-5 max-h-[70%]`}>
            <Text style={tw`text-lg font-bold mb-4`}>
              {activeSelect === "role"
                ? "Select Role"
                : activeSelect === "access"
                  ? "Select Access Type"
                  : activeSelect === "time"
                    ? "Select Time"
                    : "Select Day"}
            </Text>

            <FlatList
              data={getData().filter((d) =>
                d.name.toLowerCase().includes(search.toLowerCase())
              )}
              keyExtractor={(item) => item.id}
              renderItem={renderItem}
              showsVerticalScrollIndicator={false}
            />
          </View>
        </Pressable>
      </Modal>
    </View>
  );
};

export default AddMemberScreen;
