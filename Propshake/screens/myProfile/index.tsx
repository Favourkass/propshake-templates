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

const ProfileViewScreen = ({ navigation }: any) => {
  const [guardsExpanded, setGuardsExpanded] = useState(false);
  const [profile, setProfile] = useState<any>(null);
  const [guards, setGuards] = useState<any[]>([]);
  const [confirmVisible, setConfirmVisible] = useState(false);
  const [deletePinModal, setDeletePinModal] = useState(false);
  const [pin, setPin] = useState("");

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
          Profile
        </Text>
        <View style={tw`w-6`} />
      </View>

      <ScrollView contentContainerStyle={tw`p-4 pb-24`}>
        {/* Profile Card */}
        <View
          style={tw`bg-[#FCE0D41A] rounded-lg p-5 items-center mb-5 border-[#FCE0D4] border`}
        >
          <View
            style={tw`w-16 h-16 rounded-full bg-[#FCE0D4] items-center justify-center`}
          >
            <Text style={tw`text-2xl font-bold text-white`}>
              {security?.name?.charAt(0) || "-"}
            </Text>
          </View>
          <Text style={tw`mt-3 text-black font-semibold text-lg`}>
            {security?.name || "Loading..."}
          </Text>
          <Text style={tw`text-black text-sm`}>Security Supervisor</Text>
          <Text style={tw`text-black text-xs mt-1`}>
            ID: {security?.id || "--"}
          </Text>
        </View>

        {/* Edit Profile Button */}
        <DynamicButton
          text="Edit Profile"
          onPress={() => {
            navigation.navigate("updateProfile");
          }}
          //   isActive={isActive}
          //   loading={loading}
        />

        {/* Personalization */}
        <Text style={tw`text-base  mb-2 mt-4`}>Personalization</Text>
        <TouchableOpacity
          style={tw`bg-white border border-gray-200 rounded-xl p-4 flex-row items-center mb-4`}
          onPress={() => navigation.navigate("homeCircle")}
        >
          <Image
            source={imagesAndIcons.homeCircle}
            style={{
              width: 34,
              height: 34,
              resizeMode: "contain",
              marginRight: 12,
            }}
          />
          <View>
            <Text style={tw`text-gray-800 font-medium`}>Home Circle</Text>
            <Text style={tw`text-xs text-gray-500`}>
              Manage your home circle
            </Text>
          </View>
        </TouchableOpacity>

        {/* Security */}
        <Text style={tw`text-base mb-3 mt-6`}>Security</Text>

        {/* Change Password */}
        <TouchableOpacity
          style={tw`bg-white border border-gray-200 rounded-xl p-4 flex-row items-center mb-2`}
          onPress={() => navigation.navigate("HomeCircle")}
        >
          <Image
            source={imagesAndIcons.changePassword}
            style={{
              width: 34,
              height: 34,
              resizeMode: "contain",
              marginRight: 12,
            }}
          />
          <View>
            <Text style={tw`text-gray-800 font-medium`}>Change Password</Text>
            <Text style={tw`text-xs text-gray-500`}>Update your password</Text>
          </View>
        </TouchableOpacity>

        {/* Logout */}
        <TouchableOpacity
          style={tw`bg-white border border-gray-200 rounded-xl p-4 flex-row items-center mb-2`}
          onPress={() => navigation.navigate("HomeCircle")}
        >
          <Image
            source={imagesAndIcons.logOuut}
            style={{
              width: 34,
              height: 34,
              resizeMode: "contain",
              marginRight: 12,
            }}
          />
          <View>
            <Text style={tw`text-gray-800 font-medium`}>Log Out</Text>
            <Text style={tw`text-xs text-gray-500`}>
              Sign out of your account
            </Text>
          </View>
        </TouchableOpacity>
        {/* Delete Account */}
        <TouchableOpacity
          style={tw`bg-white border border-gray-200 rounded-xl p-4 flex-row items-center mb-2`}
          onPress={() => navigation.navigate("HomeCircle")}
        >
          <Image
            source={imagesAndIcons.deleteIcon}
            style={{
              width: 34,
              height: 34,
              resizeMode: "contain",
              marginRight: 12,
            }}
          />
          <View>
            <Text style={tw`text-gray-800 font-medium`}>Delete Account</Text>
            <Text style={tw`text-xs text-gray-500`}>
              Permanently delete your account
            </Text>
          </View>
        </TouchableOpacity>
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
      <Modal visible={deletePinModal} transparent animationType="fade">
        <View style={tw`flex-1 justify-center items-center bg-black/50`}>
          <View style={tw`bg-white w-90 rounded-2xl p-6 items-center`}>
            <Image source={imagesAndIcons.key} style={tw`h-13 w-13 mb-3`} />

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
