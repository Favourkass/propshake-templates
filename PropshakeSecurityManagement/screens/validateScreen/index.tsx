import React, { useState, useEffect, useCallback } from "react";
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  SafeAreaView,
  Dimensions,
  ActivityIndicator,
  Modal,
} from "react-native";

import tw from "twrnc";
import { imagesAndIcons } from "../../constants/imagesAndIcons";
import OtpInput from "../../components/otpInput";
import { useAtom } from "jotai";
import { loginAtom } from "../login";
import api from "../../constants/api";
import { useFocusEffect } from "@react-navigation/native";

const screenWidth = Dimensions.get("window").width;

type ValidationStatus = "approved" | "denied";

type ValidationRecord = {
  id: string;
  name: string;
  status: ValidationStatus;
  address: string;
  time: string;
};

function generateDemoValidations(): ValidationRecord[] {
  // 50-50 chance of having demo validations or not
  const hasData = Math.random() < 0.5;
  if (!hasData) return [];

  // Create 4 records, alternating approved/denied
  const names = ["Somma Okafor", "Ada Nwosu", "Emeka Obi", "Chidi Eze"];
  const statuses: ValidationStatus[] = ["approved", "denied"];
  return names.map((name, i) => ({
    id: `${i}`,
    name,
    status: statuses[i % 2],
    address: "Block C unit 22",
    time: "1:32pm",
  }));
}

export default function ValidateScreen({ navigation }: any) {
  const [otp, setOtp] = useState("");
  const [modalVisible, setModalVisible] = useState(false);
  const [visitorDetails, setVisitorDetails] = useState<any>(null);
  const [loginData, setLoginData] = useAtom<any>(loginAtom);
  const [loading, setLoading] = useState(false);
  useEffect(() => {
    const demoData = generateDemoValidations();
    setValidations(demoData);
  }, []);
  const [allValidations, setAllValidations] = useState<ValidationRecord[]>([]);
  const [validations, setValidations] = useState<ValidationRecord[]>([]);
  const [showAll, setShowAll] = useState(false);
  const handleValidateCode = async () => {
    try {
      const payload = {
        token: loginData?.estate?.code,
        code: otp,
      };

      // console.log("Validation Payload:", payload);

      const response = await api.post(
        "/api/estate/security/validate/code",
        payload
      );
      setVisitorDetails(response.data);
      setModalVisible(true);

      // You can navigate or show feedback here based on API response
    } catch (error: any) {
      console.error("Validation Error:", error.response.data);
      alert(error.response.data.message);
    }
  };
  const getRecentAccess = async () => {
    try {
      const res = await api.get(`/api/estate/security/code/history`);

      // transform API response into ValidationRecord[]
      const formatted = res.data.data.map((item: any) => ({
        id: item.id.toString(),
        name: item.name,
        status: item.status === "1" ? "approved" : "denied", // adjust based on your API
        address: item.address ?? "Unknown",
        time: item.time ?? new Date(item.created_at).toLocaleTimeString(),
      }));

      setAllValidations(formatted);
      setValidations(formatted.slice(0, 5)); // only first 5 initially
    } catch (err: any) {
      console.error("Fetch Recent Access Error:", err?.response?.data || err);
    }
  };
  useFocusEffect(
    useCallback(() => {
      getRecentAccess();
    }, [])
  );
  const isActive = otp.length > 4;

  return (
    <SafeAreaView style={tw`flex-1 bg-white`}>
      <KeyboardAvoidingView
        style={tw`flex-1 bg-white`}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <View
          style={tw`flex-row justify-between items-center w-full bg-white px-6 py-3 mb-4`}
        >
          <Text style={tw`text-xl font-bold`}>Estate Security</Text>
          <TouchableOpacity onPress={() => navigation.openDrawer()}>
            <Image
              source={imagesAndIcons.filter}
              style={tw`w-6 h-6`}
              resizeMode="contain"
            />
          </TouchableOpacity>
        </View>
        <ScrollView
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={[
            tw` bg-[#F8F8F8]`,
            {
              paddingTop: Platform.OS === "android" ? 40 : 20,
              paddingHorizontal: 24,
              flexGrow: 1,
            },
          ]}
        >
          {/* Header */}

          {/* Main content container with gray bg */}
          <View style={[tw`flex-1`, { backgroundColor: "#F8F8F8" }]}>
            {/* Validate Access Code header */}
            <Text style={tw`text-xl mb-1`}>Validate Access Code</Text>
            <Text style={tw`text-base text-[#979797] mb-6`}>
              Enter visitors access code to validate entry
            </Text>

            {/* White card with Access Code + OtpInput */}
            <View
              style={[
                tw`bg-white rounded-lg mb-6`,
                { borderWidth: 1, borderColor: "#E0E0E0", padding: 16 },
              ]}
            >
              <Text style={tw`text-lg mb-3`}>Access Code</Text>
              <OtpInput onChangeCode={(code) => setOtp(code)} />
            </View>

            <TouchableOpacity
              style={[
                tw`py-3 rounded-[30px] mb-4 flex-row justify-center items-center`,
                isActive ? tw`bg-[#F24A00]` : tw`bg-[#DCDCDC]`,
              ]}
              disabled={!isActive || loading}
              onPress={handleValidateCode}
            >
              {loading ? (
                <ActivityIndicator size="small" color="#fff" />
              ) : (
                <Text style={[tw`text-center text-lg font-bold text-white`]}>
                  Validate Code
                </Text>
              )}
            </TouchableOpacity>

            {/* Recent Validations container */}
            {/* Recent Validations container */}
            <View style={[tw`bg-white rounded-lg px-2 pt-5 pb-4`, { flex: 1 }]}>
              {/* Header row */}
              <View style={tw`flex-row justify-between items-center mb-4`}>
                <Text style={tw`text-base font-semibold`}>
                  Recent Validations
                </Text>
                {allValidations.length > 5 && !showAll && (
                  <TouchableOpacity
                    onPress={() => {
                      setValidations(allValidations);
                      setShowAll(true);
                    }}
                  >
                    <Text style={tw`text-[#F24A00] underline`}>See all</Text>
                  </TouchableOpacity>
                )}
              </View>

              {validations.length === 0 ? (
                <View style={tw`flex-1 justify-center items-center`}>
                  <Text style={tw`text-gray-400 text-lg`}>
                    No recent validations yet.
                  </Text>
                </View>
              ) : (
                <ScrollView
                  style={{ maxHeight: 300 }} // 👈 limit scrollable height
                  showsVerticalScrollIndicator={false}
                >
                  {validations.map(({ id, name, status, address, time }) => {
                    const isApproved = status === "approved";
                    return (
                      <View
                        key={id}
                        style={[
                          tw`mb-4 p-4 rounded-lg border mx-1`,
                          { borderColor: "#D3D3D3" },
                        ]}
                      >
                        <View
                          style={tw`flex-row justify-between items-center mb-2`}
                        >
                          <Text style={tw`text-lg font-semibold`}>{name}</Text>
                          <View
                            style={[
                              tw`flex-row items-center px-2 py-1 rounded-full`,
                              {
                                backgroundColor: isApproved
                                  ? "rgba(95, 206, 85, 0.1)"
                                  : "rgba(235, 0, 27, 0.1)",
                                width: 100,
                                justifyContent: "center",
                              },
                            ]}
                          >
                            {isApproved ? (
                              <>
                                <Text
                                  style={[
                                    tw`mr-2 text-base font-bold`,
                                    { color: "#5FCE55" },
                                  ]}
                                >
                                  ✓
                                </Text>
                                <Text
                                  style={[
                                    tw`text-sm font-semibold`,
                                    { color: "#5FCE55" },
                                  ]}
                                >
                                  Approved
                                </Text>
                              </>
                            ) : (
                              <>
                                <View
                                  style={[
                                    tw`w-2 h-2 rounded-full mr-2`,
                                    { backgroundColor: "#EB001B" },
                                  ]}
                                />
                                <Text
                                  style={[
                                    tw`text-sm font-semibold`,
                                    { color: "#EB001B" },
                                  ]}
                                >
                                  Denied
                                </Text>
                              </>
                            )}
                          </View>
                        </View>
                        <Text style={[tw`text-sm`, { color: "#979797" }]}>
                          {address}, {time}
                        </Text>
                      </View>
                    );
                  })}
                </ScrollView>
              )}
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
      <Modal
        visible={modalVisible}
        animationType="slide"
        transparent
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={tw`flex-1 bg-black/40 justify-center items-center`}>
          <View style={tw`bg-white w-11/12 rounded-2xl p-5`}>
            {/* Header */}
            <View style={tw`flex-row justify-between items-center mb-4`}>
              <Text style={tw`text-lg font-bold`}>Visitor’s Details</Text>
              <TouchableOpacity onPress={() => setModalVisible(false)}>
                <Text style={tw`text-xl font-bold`}>✕</Text>
              </TouchableOpacity>
            </View>

            {/* Divider */}
            <View style={tw`h-[1px] bg-gray-200 mb-4`} />

            {/* Visitor info */}
            <View style={tw`flex-row items-center mb-6 justify-between`}>
              {/* Left side: avatar + name */}
              <View style={tw`flex-row items-center`}>
                <View
                  style={tw`w-12 h-12 rounded-full bg-gray-200 justify-center items-center mr-3`}
                >
                  <Text style={tw`text-lg font-bold`}>
                    {visitorDetails?.user.first_name?.[0] || "?"}
                  </Text>
                </View>
                <Text style={tw`text-base font-semibold`}>
                  {visitorDetails?.user.first_name || "Unknown"}
                </Text>
              </View>

              {/* Right side: Valid Code Badge */}
              <View style={tw`px-3 py-1 rounded-full bg-[#5FCE551A]`}>
                <Text style={tw`text-green-600 text-sm font-medium`}>
                  Valid Code
                </Text>
              </View>
            </View>

            {/* Visiting Estate */}
            <View style={tw`mb-6`}>
              <Text style={tw`text-sm`}>Visiting Estate</Text>
              <Text style={tw`text-gray-500`}>{loginData?.estate?.name}</Text>
            </View>

            {/* Divider */}
            <View style={tw`h-[1px] bg-gray-200 mb-6`} />

            {/* House Address */}
            <View style={tw`mb-6`}>
              <Text style={tw`text-sm`}>House Address</Text>
              <Text style={tw`text-gray-500`}>
                {visitorDetails?.user.house_number || "N/A"}{" "}
                {visitorDetails?.user.street_name || "N/A"}
              </Text>
            </View>

            {/* Divider */}
            <View style={tw`h-[1px] bg-gray-200 mb-6`} />

            {/* Expected Arrival */}
            <View style={tw`mb-8`}>
              <Text style={tw`text-sm`}>Expected Arrival</Text>
              <Text style={tw`text-gray-500`}>
                {visitorDetails?.validated_at
                  ? new Date(visitorDetails.validated_at).toLocaleString(
                      "en-GB",
                      {
                        year: "numeric",
                        month: "long",
                        day: "numeric",
                        hour: "2-digit",
                        minute: "2-digit",
                      }
                    )
                  : "N/A"}
              </Text>
            </View>

            {/* Confirm button */}
            <TouchableOpacity
              style={tw`bg-[#F24A00] py-3 rounded-full`}
              onPress={() => {
                setModalVisible(false);
              }}
            >
              <Text style={tw`text-white text-center text-lg font-bold`}>
                Confirm
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}
