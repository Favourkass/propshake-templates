import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  FlatList,
  Platform,
  Modal,
  ScrollView,
  Alert,
  Pressable,
} from "react-native";
import tw from "twrnc";
import { imagesAndIcons } from "../../constants/imagesAndIcons";
import DynamicInput from "../../components/Input";
import DateTimePicker from "@react-native-community/datetimepicker";
import DynamicButton from "../../components/button";
import { MaterialIcons } from "@expo/vector-icons"; // for check + dot
import { Feather, AntDesign } from "@expo/vector-icons";
import * as Clipboard from "expo-clipboard";
import { Ionicons } from "@expo/vector-icons";
import api from "../../constants/api";
import { formatDate } from "../../constants/utils";
import Toast from "../../components/toastComponent";

// Demo Data for Manage Guests
const demoGuests = [
  {
    id: "1",
    name: "Jane Doe",
    status: "Active",
    date: "12 Aug 2025, 10:00 AM",
    passType: "Single Pass",
    code: "XJ92KD",
  },
  {
    id: "2",
    name: "Michael Smith",
    status: "Expired",
    date: "05 Aug 2025, 3:00 PM",
    passType: "Multi Pass",
    code: "MM45PL",
  },
  {
    id: "3",
    name: "Sarah Johnson",
    status: "Revoked",
    date: "01 Aug 2025, 6:00 PM",
    passType: "Single Pass",
    code: "RV77QS",
  },
];

export default function Guests({ navigation }: any) {
  const [activeTab, setActiveTab] = useState<"invite" | "manage">("invite");
  const [selectedOption, setSelectedOption] = useState<"single" | "multi">(
    "single"
  );
  const [startDateManage, setStartDateManage] = useState(new Date(2025, 7, 14));
  const [endDateManage, setEndDateManage] = useState(new Date(2025, 7, 31));
  const [showDatePicker, setShowDatePicker] = useState<null | "start" | "end">(
    null
  );
  const [loading, setLoading] = useState(false);
  const [filterVisible, setFilterVisible] = useState(false);
  const [selectedStatus, setSelectedStatus] = useState<string>("All");
  const [selectedPassType, setSelectedPassType] = useState<String>("All");
  const [detailsVisible, setDetailsVisible] = useState(false);
  const [confirmVisible, setConfirmVisible] = useState(false);
  const [actionType, setActionType] = useState<
    "share" | "revoke" | "delete" | null
  >(null);
  const [g, setG] = useState<any>({});
  const openConfirm = (type: "share" | "revoke" | "delete") => {
    setActionType(type);
    setConfirmVisible(true);
  };
  // Start date/time
  const [startDate, setStartDate] = useState(new Date());
  const [startTime, setStartTime] = useState(new Date());

  // End date/time (for multi)
  const [endDate, setEndDate] = useState(new Date());
  const [endTime, setEndTime] = useState(new Date());
  const [guests, setGuests] = useState<any[]>([]);
  const [activePicker, setActivePicker] = useState<
    null | "startDate" | "startTime" | "endDate" | "endTime"
  >(null);
  const [toast, setToast] = useState<null | {
    type: "success" | "error";
    msg: string;
  }>(null);
  const [address, setAddress] = useState("");
  const [reason, setReason] = useState("");
  const [guestName, setGuestName] = useState("");

  const options = [
    { id: "single", label: "Single Pass" },
    { id: "multi", label: "Multi Pass" },
  ];
  const fetchGuests = async () => {
    try {
      const res = await api.get("/api/resident/all/guests"); // replace with your API
      const data = await res.data.data;
    //   console.log("Guests API Response:", data);
      const normalized = (data || []).map((g: any) => ({
        id: g.id,
        name: g.name || "Unknown",
        date: formatDate(g.date) || "N/A",
        passType: g.type || "N/A",
        code: g.code || "",
        status: g.validated ? "validated" : "pending", // since API has no status
      }));

      setGuests(normalized);
    } catch (error) {
      console.error("Error fetching guests:", error);
    }
  };

  useEffect(() => {
    fetchGuests();
  }, []);
  // ----- Render Status -----
  const renderStatus = (status: string) => {
    switch (status) {
      case "Active":
        return (
          <View
            style={[
              tw`flex-row items-center px-2 py-0.5 rounded-full`,
              { backgroundColor: "#5FCE551A" }, // 10% tint
            ]}
          >
            {/* Simple check mark */}
            <AntDesign name="check" size={14} color="#3BB54A" />
            <Text style={tw`ml-1 text-[#3BB54A] text-sm`}>Active</Text>
          </View>
        );

      case "Expired":
        return (
          <View
            style={[
              tw`flex-row items-center px-2 py-0.5 rounded-full`,
              { backgroundColor: "#EB001B1A" }, // 10% tint
            ]}
          >
            <View
              style={[
                tw`w-2 h-2 rounded-full mr-1`,
                { backgroundColor: "#EB001B" },
              ]}
            />
            <Text style={[tw`text-sm`, { color: "#EB001B" }]}>Expired</Text>
          </View>
        );

      case "Revoked":
        return (
          <View
            style={[
              tw`flex-row items-center px-2 py-0.5 rounded-full`,
              { backgroundColor: "#FDA8031A" }, // 10% tint
            ]}
          >
            <View
              style={[
                tw`w-2 h-2 rounded-full mr-1`,
                { backgroundColor: "#FDA803" },
              ]}
            />
            <Text style={[tw`text-sm `, { color: "#FDA803" }]}>Revoked</Text>
          </View>
        );

      default:
        return null;
    }
  };

  const copyToClipboard = async (code: string) => {
    await Clipboard.setStringAsync(code);
    Alert.alert("Copied", "Guest code copied to clipboard");
  };

  const buildPayload = () => {
    if (selectedOption === "single") {
    //   console.log(startDate, "start");
      return {
        name: guestName,
        address,
        date: startDate, // YYYY-MM-DD
        time: formatTime(startTime), // HH:mm
        type: "Single Pass",
        reason,
      };
    } else {
      return {
        name: guestName,
        address,
        type: "Multi Pass",
        reason,
        start_at: `${startDate} ${formatTime(startTime)}`,
        expire_at: `${endDate} ${formatTime(endTime)}`,
      };
    }
  };
  const handleGenerate = async () => {
    setLoading(true);
    try {
      const payload = buildPayload();
    //   console.log(payload, "datatattatatat");
      const response = await api.post(
        "/api/resident/access/code/generate",
        payload
      );
      //@ts-ignore
      setToast({ type: "success", msg: response.data.message });
      setAddress("");
      setGuestName("");
      setReason("");
      navigation.navigate('accessCode')
      //    fetchGuests();
      //   navigation.navigate("Main");
    } catch (error: any) {
      setToast({
        type: "error",
        msg: error.response?.data.message || "Request Failed",
      });
      console.error("Failed to generate code", error.response?.data.message);
    } finally {
      setLoading(false);
    }
  };
  const renderGuestCard = (g: any) => (
    <>
      <TouchableOpacity
        key={g.id}
        onPress={() => {
          setG(g);
          setDetailsVisible(true);
        }}
        style={tw`bg-white border border-gray-200 rounded-xl p-4 mb-3`}
      >
        {/* Top Row */}
        <View style={tw`flex-row justify-between items-center mb-2`}>
          <Text style={[tw`text-base tex-[#02050F]`, { fontWeight: 400 }]}>
            {g.name}
          </Text>
          {renderStatus(g.status)}
        </View>

        {/* Date */}
        <Text style={tw`text-gray-500 text-sm mb-2`}>{g.date}</Text>

        {/* Pass + Code */}
        <View style={tw`flex-row justify-between items-center`}>
          <Text style={tw`text-gray-700 text-sm text-[#979797]`}>
            {g.passType}
          </Text>

          <TouchableOpacity
            onPress={() => copyToClipboard(g.code)}
            style={[
              tw`flex-row items-center border border-[#364675] px-3 py-1`,
              {
                borderRadius: 10,
                backgroundColor: "rgba(214, 218, 227, 0.4)",
              },
            ]}
          >
            <Ionicons name="copy" size={14} color="#0E225A" style={tw`mr-1`} />
            <Text style={tw`text-[#364675] font-semibold text-sm`}>
              {g.code}
            </Text>
          </TouchableOpacity>
        </View>
      </TouchableOpacity>
    </>
  );

  const renderOption = ({ item }: { item: { id: string; label: string } }) => {
    const isSelected = selectedOption === item.id;

    return (
      <TouchableOpacity
        onPress={() => setSelectedOption(item.id as "single" | "multi")}
        style={tw.style(
          `flex-row items-center border rounded-lg px-3 py-3 mb-3`,
          { borderColor: isSelected ? "#F24A00" : "#E6E8F2" }
        )}
      >
        {isSelected ? (
          <Image source={imagesAndIcons.Checkbox} style={tw`h-5 w-5 mr-2`} />
        ) : (
          <Image source={imagesAndIcons.uncheck} style={tw`h-5 w-5 mr-2`} />
        )}
        <Text style={tw`flex-1 text-base text-gray-800`}>{item.label}</Text>
      </TouchableOpacity>
    );
  };

  // utils/dateFormatter.ts

  const formatTime = (t: Date) =>
    `${t.getHours().toString().padStart(2, "0")}:${t
      .getMinutes()
      .toString()
      .padStart(2, "0")}`;

  return (
    <View style={tw`flex-1 bg-white pt-13`}>
      {/* Header */}
      <View style={tw`flex-row items-center justify-between px-4 mb-3`}>
        <Text style={tw`text-[25px] font-bold`}>Guests</Text>
        {activeTab === "manage" && (
          <TouchableOpacity
            onPress={() => {
              setFilterVisible(true);
            }}
          >
            <Image
              source={imagesAndIcons.filtersIcon}
              style={tw`w-6 h-6`}
              resizeMode="contain"
            />
          </TouchableOpacity>
        )}
      </View>
      {toast && (
        <Toast
          type={toast.type}
          message={toast.msg}
          onClose={() => setToast(null)}
        />
      )}
      <View style={tw`w-full h-[1px] bg-[#E6E8F2] my-2`} />

      {/* Tabs */}
      <View style={tw`flex-row items-center justify-between px-4 pt-4 pb-2`}>
        <TouchableOpacity
          onPress={() => setActiveTab("invite")}
          style={tw.style(
            `flex-row items-center px-4 py-2 rounded-full w-[47%]`,
            activeTab === "invite" ? `bg-[#F24A00]` : `bg-[#EDEDED]/50`
          )}
        >
          <Image
            source={imagesAndIcons.UserPlus}
            style={tw.style(`w-5 h-5 mr-2`, {
              tintColor: activeTab === "invite" ? "#fff" : "#000",
            })}
            resizeMode="contain"
          />
          <Text
            style={tw.style(
              `text-[16px] font-semibold`,
              activeTab === "invite" ? `text-white` : `text-black`
            )}
          >
            Invite Guests
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => {
            setActiveTab("manage");
            fetchGuests();
          }}
          style={tw.style(
            `flex-row items-center px-4 py-2 rounded-full w-[47%]`,
            activeTab === "manage" ? `bg-[#F24A00]` : `bg-[#EDEDED]/50`
          )}
        >
          {activeTab === "manage" ? (
            <Image
              source={imagesAndIcons.manageActiveIcon}
              style={tw.style(`w-5 h-5 mr-2`)}
              resizeMode="contain"
            />
          ) : (
            <Image
              source={imagesAndIcons.UsersFour}
              style={tw.style(`w-5 h-5 mr-2`)}
              resizeMode="contain"
            />
          )}

          <Text
            style={tw.style(
              `text-[16px] font-semibold`,
              activeTab === "manage" ? `text-white` : `text-black`
            )}
          >
            Manage Guests
          </Text>
        </TouchableOpacity>
      </View>

      {/* Body */}
      {activeTab === "invite" ? (
        // ------- Invite Guest Form -------
        <ScrollView
          style={tw`px-4 pt-4 pb-2 mb-4`}
          showsVerticalScrollIndicator={false}
        >
          {/* Pass type */}
          <Text style={tw`mt-4 mb-4`}>Pass Type</Text>
          <FlatList
            data={options}
            renderItem={renderOption}
            keyExtractor={(item) => item.id}
          />

          {/* Inputs */}
          <View style={tw`mt-2`}>
            <DynamicInput
              label="Address"
              placeholder="Enter Your Address"
              value={address}
              onChangeText={setAddress}
              type="text"
            />
          </View>
          <View style={tw`mt-2`}>
            <DynamicInput
              label="Guest Name"
              placeholder="Enter Guest Name"
              value={guestName}
              onChangeText={setGuestName}
              type="text"
            />
          </View>

          {/* Date & Time Section */}
          {selectedOption === "single" ? (
            <>
              <Text style={tw`mt-4 mb-4`}>Date & Time of Visit</Text>
              <View style={tw`flex-row justify-between mb-4`}>
                <TouchableOpacity
                  onPress={() => setActivePicker("startDate")}
                  style={tw`flex-1 border border-gray-300 p-3 rounded-lg mr-2 flex-row justify-between items-center`}
                >
                  <Text style={tw`text-gray-600`}>{formatDate(startDate)}</Text>
                  <Image
                    source={imagesAndIcons.calendarColored}
                    style={tw`h-5 w-5 ml-2`}
                  />
                </TouchableOpacity>
                <TouchableOpacity
                  onPress={() => setActivePicker("startTime")}
                  style={tw`flex-1 border border-gray-300 p-3 rounded-lg ml-2 flex-row justify-between items-center`}
                >
                  <Text style={tw`text-gray-600`}>{formatTime(startTime)}</Text>
                  <Image
                    source={imagesAndIcons.time}
                    style={tw`h-5 w-5 ml-2`}
                  />
                </TouchableOpacity>
              </View>
            </>
          ) : (
            <>
              {/* Start Date & Time */}
              <Text style={tw`mt-4 mb-4`}>Start Date & Time of Visit</Text>
              <View style={tw`flex-row justify-between mb-4`}>
                <TouchableOpacity
                  onPress={() => setActivePicker("startDate")}
                  style={tw`flex-1 border border-gray-300 p-3 rounded-lg mr-2 flex-row justify-between items-center`}
                >
                  <Text style={tw`text-gray-600`}>{formatDate(startDate)}</Text>
                  <Image
                    source={imagesAndIcons.calendarColored}
                    style={tw`h-5 w-5 ml-2`}
                  />
                </TouchableOpacity>
                <TouchableOpacity
                  onPress={() => setActivePicker("startTime")}
                  style={tw`flex-1 border border-gray-300 p-3 rounded-lg ml-2 flex-row justify-between items-center`}
                >
                  <Text style={tw`text-gray-600`}>{formatTime(startTime)}</Text>
                  <Image
                    source={imagesAndIcons.time}
                    style={tw`h-5 w-5 ml-2`}
                  />
                </TouchableOpacity>
              </View>

              {/* End Date & Time */}
              <Text style={tw`mt-4 mb-4`}>End Date & Time of Visit</Text>
              <View style={tw`flex-row justify-between mb-4`}>
                <TouchableOpacity
                  onPress={() => setActivePicker("endDate")}
                  style={tw`flex-1 border border-gray-300 p-3 rounded-lg mr-2 flex-row justify-between items-center`}
                >
                  <Text style={tw`text-gray-600`}>{formatDate(endDate)}</Text>
                  <Image
                    source={imagesAndIcons.calendarColored}
                    style={tw`h-5 w-5 ml-2`}
                  />
                </TouchableOpacity>
                <TouchableOpacity
                  onPress={() => setActivePicker("endTime")}
                  style={tw`flex-1 border border-gray-300 p-3 rounded-lg ml-2 flex-row justify-between items-center`}
                >
                  <Text style={tw`text-gray-600`}>{formatTime(endTime)}</Text>
                  <Image
                    source={imagesAndIcons.time}
                    style={tw`h-5 w-5 ml-2`}
                  />
                </TouchableOpacity>
              </View>
            </>
          )}

          {/* Reason input */}
          <View style={tw`mt-2`}>
            <DynamicInput
              label="Reason for Visit"
              placeholder="Enter Reason"
              value={reason}
              onChangeText={setReason}
              type="text"
            />
          </View>

          <DynamicButton
            text="Generate Access Code"
            onPress={handleGenerate}
            // onPress={()=>{
            //     navigation.navigate('accessCode')
            // }}
            loading={loading}
          />
        </ScrollView>
      ) : (
        // ------- Manage Guests List -------
        <ScrollView style={tw`px-4 pt-4`}>
          {guests.length === 0 ? (
            <View style={tw`flex-1 justify-center items-center`}>
              <Text
                style={[tw`text-center text-lg`, { color: "rgba(2,5,15,0.8)" }]}
              >
                Nothing here yet
              </Text>
            </View>
          ) : (
            <ScrollView style={tw`px-4 pt-4`}>
              {guests.map(renderGuestCard)}
            </ScrollView>
          )}
        </ScrollView>
      )}

      {/* Picker Modal */}
      <Modal visible={!!activePicker} transparent animationType="slide">
        <View style={tw`flex-1 justify-center items-center bg-black/50`}>
          <View style={tw`bg-white p-4 rounded-lg w-80`}>
            {activePicker && (
              <DateTimePicker
                value={
                  activePicker === "startDate"
                    ? startDate
                    : activePicker === "startTime"
                      ? startTime
                      : activePicker === "endDate"
                        ? endDate
                        : endTime
                }
                mode={activePicker.includes("Date") ? "date" : "time"}
                display={Platform.OS === "ios" ? "spinner" : "default"}
                onChange={(event, selected) => {
                  if (selected) {
                    if (activePicker === "startDate") setStartDate(selected);
                    if (activePicker === "startTime") setStartTime(selected);
                    if (activePicker === "endDate") setEndDate(selected);
                    if (activePicker === "endTime") setEndTime(selected);
                  }
                  setActivePicker(null);
                }}
              />
            )}
            <TouchableOpacity
              style={tw`mt-3 p-2 bg-gray-200 rounded`}
              onPress={() => setActivePicker(null)}
            >
              <Text style={tw`text-center text-gray-800`}>Close</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
      <Modal
        visible={filterVisible}
        transparent
        animationType="slide"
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
            <Text style={tw`text-sm mb-2`}>Status</Text>
            <View style={tw`flex-row mb-4 flex-wrap`}>
              {["All", "Active", "Expired", "Revoked"].map((s) => {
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

            {/* Pass Type */}
            <Text style={tw`text-sm mb-2`}>Pass Type</Text>
            <View style={tw`flex-row mb-6 flex-wrap`}>
              {["All", "Multi", "Single"].map((t) => {
                const isActive = selectedPassType === t;
                return (
                  <TouchableOpacity
                    key={t}
                    onPress={() => setSelectedPassType(t)}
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
                      {t}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>

            {/* Buttons */}
            <View style={tw`flex-row justify-between`}>
              {/* Apply button */}
              <TouchableOpacity
                onPress={() => {
                  setFilterVisible(false);
                }}
                style={tw`flex-1 bg-[#F24A00] py-3 rounded-full mr-2 items-center`}
              >
                <Text style={tw`text-white font-bold`}>Apply</Text>
              </TouchableOpacity>

              {/* Clear button */}
              <TouchableOpacity
                onPress={() => {
                  setSelectedStatus("All");
                  setSelectedPassType("All");
                  setStartDate(new Date(2025, 7, 1));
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
      <Modal
        visible={detailsVisible}
        transparent
        animationType="slide"
        onRequestClose={() => setDetailsVisible(false)}
      >
        <View style={tw`flex-1 justify-end bg-black/40`}>
          <View style={tw`bg-white w-full rounded-t-2xl p-5`}>
            {/* Header */}
            <View style={tw`flex-row justify-between items-center mb-4`}>
              <Text style={tw`text-lg font-bold`}>Guest Details</Text>
              <TouchableOpacity onPress={() => setDetailsVisible(false)}>
                <Ionicons name="close" size={22} />
              </TouchableOpacity>
            </View>

            {/* Guest Card inside bottomsheet (without date) */}
            <View
              style={tw`bg-white border border-gray-200 rounded-xl p-4 mb-4`}
            >
              <View style={tw`flex-row justify-between items-center mb-2`}>
                <Text style={tw`text-base `}>{g.name}</Text>
                {renderStatus(g.status)}
              </View>

              <View style={tw`flex-row justify-between items-center mt-3`}>
                <Text style={tw`text-gray-500 text-sm`}>{g.passType}</Text>

                <TouchableOpacity
                  onPress={() => copyToClipboard(g.code)}
                  style={[
                    tw`flex-row items-center border border-[#364675] px-3 py-1`,
                    {
                      borderRadius: 10,
                      backgroundColor: "rgba(214, 218, 227, 0.4)",
                    },
                  ]}
                >
                  <Ionicons
                    name="copy"
                    size={14}
                    color="#0E225A"
                    style={tw`mr-1`}
                  />
                  <Text style={tw`text-[#364675] font-semibold text-sm`}>
                    {g.code}
                  </Text>
                </TouchableOpacity>
              </View>

              {/* Action Buttons */}
              <View style={tw`flex-row justify-center mt-4`}>
                {g.status === "Active" ? (
                  <>
                    <TouchableOpacity
                      onPress={() => {
                        setConfirmVisible(true);
                        setDetailsVisible(false);
                      }}
                    >
                      <Image
                        source={imagesAndIcons.shareButton}
                        style={tw`h-18 w-13`}
                      />
                    </TouchableOpacity>

                    <TouchableOpacity
                      onPress={() => {
                        setConfirmVisible(true);
                        setDetailsVisible(false);
                      }}
                      style={tw`ml-4 mr-4`}
                    >
                      <Image
                        source={imagesAndIcons.revokeBtn}
                        style={tw`h-18 w-13`}
                      />
                    </TouchableOpacity>

                    <TouchableOpacity
                      onPress={() => {
                        setConfirmVisible(true);
                        setDetailsVisible(false);
                      }}
                    >
                      <Image
                        source={imagesAndIcons.deleteBtn}
                        style={tw`h-18 w-13`}
                      />
                    </TouchableOpacity>
                  </>
                ) : (
                  <TouchableOpacity
                    onPress={() => {
                      setConfirmVisible(true);
                      setDetailsVisible(false);
                    }}
                  >
                    <Image
                      source={imagesAndIcons.deleteBtn}
                      style={tw`h-18 w-13`}
                    />
                  </TouchableOpacity>
                )}
              </View>
            </View>
          </View>
        </View>
      </Modal>

      <Modal visible={confirmVisible} transparent animationType="fade">
        <View style={tw`flex-1 justify-center items-center bg-black/50`}>
          <View style={tw`bg-white w-80 rounded-2xl p-6 items-center`}>
            <Image
              source={imagesAndIcons.warnIcon}
              style={tw`h-13 w-13 mb-3`}
            />

            <Text style={tw`text-gray-600 text-center`}>
              Are you sure you want to proceed?
            </Text>
            <Text style={tw`text-gray-600 text-center mb-4`}>
              This action cannot be reversed
            </Text>

            <View style={tw`flex-row justify-between w-full`}>
              <Pressable
                style={tw`flex-1 rounded-lg py-2 mr-2`}
                onPress={() => setConfirmVisible(false)}
              >
                <Text style={tw`text-center text-[#EB001B] font-medium`}>
                  Cancel
                </Text>
              </Pressable>

              <Pressable
                style={tw`flex-1 rounded-lg py-2`}
                onPress={() => {
                  setConfirmVisible(false);
                  setDetailsVisible(false);
                  // handle actionType here
                }}
              >
                <Text style={tw`text-center text-black font-medium`}>
                  Proceed
                </Text>
              </Pressable>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}
