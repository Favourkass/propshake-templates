import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  Image,
  Pressable,
  Modal,
} from "react-native";
import tw from "twrnc";
import { Ionicons } from "@expo/vector-icons";
import api from "../../constants/api";
import { imagesAndIcons } from "../../constants/imagesAndIcons";
import OtpInput from "../../components/otpInput";

const ProfileViewScreen = ({navigation}:any) => {
  const [guardsExpanded, setGuardsExpanded] = useState(false);
  const [profile, setProfile] = useState<any>(null);
  const [guards, setGuards] = useState<any[]>([]);
  const [confirmVisible, setConfirmVisible] = useState(false);
  const [deletePinModal, setDeletePinModal] = useState(false);
  const [pin, setPin] = useState("");
  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await api.get("/api/estate/security/profile");
        // console.log("Profile Response:", res.data);

        setProfile(res.data.data); // contains estate + security
        setGuards(res.data.data.guards || []);
      } catch (err:any) {
        // console.log("Error fetching profile:", err.response.data);
      }
    };
    fetchProfile();
  }, []);

  const security = profile?.security;
  const estate = profile?.estate;

  return (
    <SafeAreaView style={tw`flex-1 bg-[#f8f8f8]`}>
      {/* Header */}
      <View
        style={tw`flex-row items-center px-4 py-3 border-b border-gray-200`}
      >
        <TouchableOpacity onPress={()=>{
            navigation.goBack()
        }}>
          <Ionicons name="arrow-back" size={22} color="black" />
        </TouchableOpacity>
        <Text style={tw`flex-1 text-center font-semibold text-lg`}>
          Profile
        </Text>
        <View style={tw`w-6`} />
      </View>

      <ScrollView contentContainerStyle={tw`p-4 pb-24`}>
        {/* Profile Card */}
        <View style={tw`bg-[#A6451C] rounded-lg p-5 items-center mb-5`}>
          <View
            style={tw`w-16 h-16 rounded-full bg-white items-center justify-center`}
          >
            <Text style={tw`text-2xl font-bold text-[#A6451C]`}>
              {security?.name?.charAt(0) || "-"}
            </Text>
          </View>
          <Text style={tw`mt-3 text-white font-semibold text-lg`}>
            {security?.name || "Loading..."}
          </Text>
          <Text style={tw`text-white text-sm`}>Security Supervisor</Text>
          <Text style={tw`text-white text-xs mt-1`}>
            ID: {security?.id || "--"}
          </Text>
        </View>

        {/* Personal Information */}
        <Text style={tw`text-base font-semibold mb-2`}>
          Personal Information
        </Text>
        <View style={tw`bg-white border border-gray-200 rounded-xl`}>
          {/* Phone */}
          <View
            style={tw`flex-row items-center p-3 border-b border-gray-200 p-5`}
          >
            <View style={tw`w-8 h-8 items-center justify-center mr-6`}>
              <Image
                source={imagesAndIcons.phoneNum}
                style={{ width: 40, height: 40, resizeMode: "contain" }}
              />
            </View>
            <View style={tw`flex-1`}>
              <Text style={tw`text-s`}>Phone Number</Text>
              <Text style={tw`text-gray-800`}>{security?.phone || "--"}</Text>
            </View>
          </View>

          {/* Email */}
          <View
            style={tw`flex-row items-center p-3 border-b border-gray-200 p-5`}
          >
            <View style={tw`w-8 h-8 items-center justify-center mr-3`}>
              <Image
                source={imagesAndIcons.email}
                style={{ width: 40, height: 40, resizeMode: "contain" }}
              />
            </View>
            <View style={tw`flex-1 ml-3`}>
              <Text style={tw`text-s`}>Email</Text>
              <Text style={tw`text-gray-800`}>{security?.email || "--"}</Text>
            </View>
          </View>

          {/* Estate */}
          <View style={tw`flex-row items-center p-5`}>
            <View style={tw`w-8 h-8 items-center justify-center mr-6`}>
              <Image
                source={imagesAndIcons.estate}
                style={{ width: 40, height: 40, resizeMode: "contain" }}
              />
            </View>
            <View style={tw`flex-1`}>
              <Text style={tw`text-s`}>Estate</Text>
              <Text style={tw`text-gray-800`}>{estate?.name || "--"}</Text>
            </View>
          </View>
        </View>

        {/* Managed Guards */}
        <TouchableOpacity
          onPress={() => setGuardsExpanded(!guardsExpanded)}
          style={tw`flex-row justify-between items-center mt-6 p-3`}
        >
          <Text style={tw`font-semibold text-base`}>
            Managed Security Guards
          </Text>
          <Ionicons
            name={guardsExpanded ? "chevron-down" : "chevron-forward"}
            size={20}
            color="black"
          />
        </TouchableOpacity>

        {guardsExpanded && (
          <View
            style={[
              tw`bg-white rounded-xl mt-2 p-2`,
              { borderWidth: 1, borderColor: "#F2F2F2" },
            ]}
          >
            {guards.length > 0 ? (
              guards.map((g, index) => (
                <View
                  key={g.id}
                  style={[
                    tw`bg-white rounded-xl flex-row items-center p-3 mb-2`,
                    { borderWidth: 1, borderColor: "#F2F2F2" },
                  ]}
                >
                  <View
                    style={tw`w-10 h-10 rounded-full bg-gray-200 items-center justify-center mr-3`}
                  >
                    <Text style={tw`font-semibold text-black`}>
                      {g.name?.charAt(0) || "-"}
                    </Text>
                  </View>
                  <View>
                    <Text style={tw`font-medium text-gray-800`}>{g.name}</Text>
                    <Text style={tw`text-xs text-gray-500`}>
                      Guard ID: {g.id}
                    </Text>
                  </View>
                </View>
              ))
            ) : (
              <Text style={tw`text-gray-500 text-sm text-center py-3`}>
                No guards assigned
              </Text>
            )}
          </View>
        )}

        {/* Delete Account */}
        <TouchableOpacity
          style={tw`bg-white border border-gray-200 rounded-xl p-4 mt-6 flex-row items-start`}
          onPress={() => {
            setConfirmVisible(true);
          }}
        >
          <View style={tw`w-8 h-8 items-center justify-center mr-3`}>
            <Image
              source={imagesAndIcons.delAcct}
              style={{ width: 20, height: 20, resizeMode: "contain" }}
            />
          </View>
          <View>
            <Text style={tw`text-red-600 font-semibold mb-1`}>
              Delete Account
            </Text>
            <Text style={tw`text-xs text-gray-500`}>
              Permanently delete your account
            </Text>
          </View>
        </TouchableOpacity>
      </ScrollView>
      <Modal visible={confirmVisible} transparent animationType="fade">
        <View style={tw`flex-1 justify-center items-center bg-black/50`}>
          <View style={tw`bg-white w-80 rounded-2xl p-6 items-center`}>
            <Image source={imagesAndIcons.delAcct} style={tw`h-13 w-13 mb-3`} />

            <Text style={tw`text-gray-600 text-center`}>
              Are you sure you want to proceed?
            </Text>
            <Text style={tw`text-gray-600 text-center mb-4`}>
              Deleting your account is permanent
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
                  setDeletePinModal(true);
                  //   setDetailsVisible(false);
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
      <Modal visible={deletePinModal} transparent animationType="fade">
        <View style={tw`flex-1 justify-center items-center bg-black/50`}>
          <View style={tw`bg-white w-90 rounded-2xl p-6 items-center`}>
            <Image source={imagesAndIcons.keyIcon} style={tw`h-13 w-13 mb-3`} />

            <Text style={tw`text-gray-600 text-center text-medium`}>
              Enter PIN to Proceed
            </Text>
            <View style={tw` w-full mt-4 mb-4`}>
              <OtpInput onChangeCode={(code) => setPin(code)} />
            </View>

            <View style={tw`flex-row justify-between w-full`}>
              <Pressable
                style={tw`flex-1 rounded-lg py-2 mr-2`}
                onPress={() => setDeletePinModal(false)}
              >
                <Text style={tw`text-center text-[#EB001B] font-medium`}>
                  Cancel
                </Text>
              </Pressable>

              <Pressable
                style={tw`flex-1 rounded-lg py-2`}
                onPress={() => {
                  setDeletePinModal(false);
                  //   setDetailsVisible(false);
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
    </SafeAreaView>
  );
};

export default ProfileViewScreen;
