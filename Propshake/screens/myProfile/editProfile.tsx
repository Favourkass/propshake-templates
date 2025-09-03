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
import OtpInput from "../../components/otpinput";
import DynamicButton from "../../components/button";
import DynamicInput from "../../components/Input";
import { LinearGradient } from "expo-linear-gradient";

const UpdateProfileScreen = ({ navigation }: any) => {
  const [guardsExpanded, setGuardsExpanded] = useState(false);
  const [profile, setProfile] = useState<any>(null);
  const [guards, setGuards] = useState<any[]>([]);
  const [confirmVisible, setConfirmVisible] = useState(false);
  const [deletePinModal, setDeletePinModal] = useState(false);
  const [pin, setPin] = useState("");
  const [oldPassword, setOldPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [visible, setVisible] = useState(true);

  const security = profile?.security;
  const estate = profile?.estate;

  return (
    <SafeAreaView style={tw`flex-1 bg-[#f8f8f8]`}>
      {/* Header */}
      <View
        style={tw`flex-row items-center px-4 py-3 border-b border-gray-200`}
      >
        <TouchableOpacity
          onPress={() => {
            navigation.goBack();
          }}
        >
          <Ionicons name="arrow-back" size={22} color="black" />
        </TouchableOpacity>
        <Text style={tw`flex-1 text-center font-semibold text-lg`}>
          Edit Profile
        </Text>
        <View style={tw`w-6`} />
      </View>

      <ScrollView contentContainerStyle={tw`p-4 pb-24`}>
        {/* Profile Card */}
        <LinearGradient
          colors={["#0E225A", "#1E49C0"]}
          start={{ x: 0, y: 0 }}
          end={{ x: 0, y: 1 }}
          style={tw`rounded-lg p-5 items-center mb-5 border border-[#FCE0D4]`}
        >
          <View style={tw`relative`}>
            {/* White border wrapper */}
            <View
              style={tw`w-20 h-20 rounded-full bg-white items-center justify-center`}
            >
              <View
                style={tw`w-16 h-16 rounded-full bg-[#FCE0D4] items-center justify-center`}
              >
                <Text style={tw`text-2xl font-bold text-white`}>
                  {security?.name?.charAt(0) || "-"}
                </Text>
              </View>
            </View>

            {/* Change Image button */}
            <TouchableOpacity
              style={tw`absolute bottom-0 right-0 w-7 h-7 rounded-full bg-white items-center justify-center border border-gray-300`}
              onPress={() => console.log("Change image pressed")}
            >
              <Image
                source={imagesAndIcons.changeImage} // replace with your icon
                style={tw`w-4 h-4`}
                resizeMode="contain"
              />
            </TouchableOpacity>
          </View>

          <Text style={tw`mt-3 text-white font-semibold text-lg`}>
            {security?.name || "Loading..."}
          </Text>
          <Text style={tw`text-white text-sm`}>Security Supervisor</Text>
          <Text style={tw`text-white text-xs mt-1`}>
            ID: {security?.id || "--"}
          </Text>
        </LinearGradient>

        {/* Personalization */}
        <Text style={tw`text-base  mb-2 mt-4`}>Account Information</Text>
        <View style={tw`mt-4`}>
          <DynamicInput
            label="Phone Number"
            placeholder="Enter Phone Number"
            type="text"
            value={""}
            onChangeText={() => {}}
            rightImage={imagesAndIcons.editPhone}
          />
        </View>
        <View style={tw`mt-4`}>
          <DynamicInput
            label="Email Address"
            value={""}
            onChangeText={() => {}}
            placeholder="Enter Email Address"
            type="text"
          />
        </View>
        <View style={tw`mt-4`}>
          <DynamicInput
            label="Home Address"
            value={""}
            onChangeText={() => {}}
            placeholder="Enter Home Address"
            type="text"
          />
        </View>
        <View style={tw`mt-4`}>
          <DynamicInput
            label="Linked Estate"
            value={""}
            onChangeText={() => {}}
            placeholder="Enter Linked Estate"
            type="text"
          />
        </View>
      </ScrollView>

      <Modal visible={confirmVisible} transparent animationType="fade">
        <View style={tw`flex-1 justify-center items-center bg-black/50`}>
          <View style={tw`bg-white w-80 rounded-2xl p-6 items-center`}>
            <Image
              source={imagesAndIcons.deleteIcon}
              style={tw`h-13 w-13 mb-3`}
            />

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
      <Modal visible={visible} transparent animationType="fade">
        <View style={tw`flex-1 justify-center items-center bg-black/50`}>
          <View style={tw`bg-white w-90 rounded-2xl p-6`}>
            {/* Header */}
            <View style={tw`flex-row justify-between items-center mb-4`}>
              <Text style={tw`text-lg font-semibold text-black`}>
                Update Password
              </Text>
              <TouchableOpacity
                onPress={() => {
                  setVisible(false);
                }}
              >
                <Image
                  source={imagesAndIcons.xTwo} // add an "x" icon in your imagesAndIcons
                  style={tw`h-5 w-5`}
                  resizeMode="contain"
                />
              </TouchableOpacity>
            </View>

            {/* Inputs */}
            <DynamicInput
              label="Old Password"
              placeholder="Enter old password"
              value={oldPassword}
              onChangeText={setOldPassword}
              type="password"
            />
            <DynamicInput
              label="New Password"
              placeholder="Enter new password"
              value={newPassword}
              onChangeText={setNewPassword}
              type="password"
            />
            <View style={tw`flex-row justify-between mt-4`}>
              {/* Cancel */}
              <TouchableOpacity
                activeOpacity={0.7}
                style={[
                  tw`w-[47%] rounded-2xl bg-[#EDEDED80] items-center justify-center py-2`,
                  { borderRadius: 40 },
                ]}
                onPress={() => setVisible(false)}
              >
                <Text style={tw`text-[#EB001B] font-medium`}>Cancel</Text>
              </TouchableOpacity>

              {/* Confirm */}
              <View style={tw`w-[47%]`}>
                <DynamicButton
                  text="Confirm"
                  onPress={() => {
                    // navigation.navigate("updateProfile");
                  }}
                />
              </View>
            </View>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
};

export default UpdateProfileScreen;
