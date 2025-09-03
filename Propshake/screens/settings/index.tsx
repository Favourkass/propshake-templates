// SettingsScreen.tsx
import React from "react";
import { View, Text, TouchableOpacity, Image } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useNavigation } from "@react-navigation/native";
import tw from "twrnc";
import { imagesAndIcons } from "../../constants/imagesAndIcons";

const settingsOptions = [
  {
    id: "statements",
    title: "Generate Statements",
    subtitle: "Download PDF of your transactions",
    icon: imagesAndIcons.generateStatement,
    route: "GenerateStatements",
  },
  {
    id: "preferences",
    title: "Notification Preferences",
    subtitle: "Manage your notification preferences",
    icon: imagesAndIcons.notificationPreference,
    route: "Notifications",
  },
  {
    id: "support",
    title: "Support & Help",
    subtitle: "Get live chat and support",
    icon: imagesAndIcons.support,
    route: "SupportHelp",
  },
];

const aboutUsOptions = [
  {
    id: "terms",
    title: "Terms of Use",
    subtitle: "Review our terms and conditions for using",
    icon: imagesAndIcons.terms,
  },
  {
    id: "privacy",
    title: "Privacy Policy",
    subtitle: "Understand how we handle your data and privacy",
    icon: imagesAndIcons.privacy,
  },
];

const SettingsScreen = () => {
  const navigation = useNavigation();

  const renderItem = (item: any) => (
    <TouchableOpacity
      key={item.id}
      style={tw`flex-row items-center py-4`}
      onPress={() => item.route && navigation.navigate(item.route as never)}
    >
      <Image source={item.icon} style={tw`w-8 h-8 mr-4`} resizeMode="contain" />
      <View style={tw`flex-1`}>
        <Text style={tw`text-base font-medium text-gray-900`}>{item.title}</Text>
        <Text style={tw`text-xs text-gray-500`}>{item.subtitle}</Text>
      </View>
      <Text style={tw`text-gray-400 text-xl`}>›</Text>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={tw`flex-1 bg-white px-4`}>
      {/* Header */}
      <View style={tw`flex-row items-center mb-4`}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={tw`text-xl mr-4`}>←</Text>
        </TouchableOpacity>
        <Text style={tw`text-lg font-bold flex-1 text-center`}>Settings</Text>
        <View style={tw`w-6`} />
      </View>

      {/* Settings Section */}
      {settingsOptions.map(renderItem)}

      {/* About Us Section */}
      <Text style={tw`text-sm font-semibold text-gray-500 mt-6 mb-2`}>
        About Us
      </Text>
      {aboutUsOptions.map(renderItem)}

      {/* <Text style={tw`text-xs text-gray-400 text-center mt-8`}>Version 1.0.0</Text> */}
    </SafeAreaView>
  );
};

export default SettingsScreen;
