// NotificationsScreen.tsx
import React, { useState } from "react";
import { View, Text, TouchableOpacity, Switch, Image } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useNavigation } from "@react-navigation/native";
import tw from "twrnc";
import { imagesAndIcons } from "../../constants/imagesAndIcons";

const pushNotifications = [
  {
    id: "reminders",
    title: "Payment Reminders",
    desc: "Receive reminders for upcoming payments",
    icon: imagesAndIcons.paymentReminder,
  },
  {
    id: "guests",
    title: "Guest Arrivals",
    desc: "Get notified when your guests arrive at the estate",
    icon: imagesAndIcons.guestArrivals,
  },
  {
    id: "announcements",
    title: "Estate Announcements",
    desc: "Stay informed about estate announcements",
    icon: imagesAndIcons.estateAnnouncement,
  },
  {
    id: "maintenance",
    title: "Maintenance Updates",
    desc: "Notifications about the status of your requests",
    icon: imagesAndIcons.maintenanceUpdate,
  },
  {
    id: "updates",
    title: "Other App Updates",
    desc: "Be the first to know about other app features and updates",
    icon: imagesAndIcons.otherAppUpdate,
  },
];

const emailNotifications = [...pushNotifications]; // replicate for demo, can differ

const NotificationsScreen = () => {
  const navigation = useNavigation();
  const [enabled, setEnabled] = useState<{ [key: string]: boolean }>({});

  const toggleSwitch = (id: string) => {
    setEnabled((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const renderItem = (item: any) => (
    <View
      key={item.id}
      style={tw`flex-row items-center py-4`}
    >
      <Image source={item.icon} style={tw`w-8 h-8 mr-4`} resizeMode="contain" />
      <View style={tw`flex-1`}>
        <Text style={tw`text-base font-medium text-gray-900`}>
          {item.title}
        </Text>
        <Text style={tw`text-xs text-gray-500`}>{item.desc}</Text>
      </View>
      <Switch
        trackColor={{ false: "#d1d5db", true: "#F24A00" }}
        thumbColor={enabled[item.id] ? "#fff" : "#f4f3f4"}
        ios_backgroundColor="#d1d5db"
        onValueChange={() => toggleSwitch(item.id)}
        value={enabled[item.id] || false}
        style={{ transform: [{ scaleX: 0.8 }, { scaleY: 0.8 }] }} // shrink size
      />
    </View>
  );

  return (
    <SafeAreaView style={tw`flex-1 bg-white px-4`}>
      {/* Header */}
      <View style={tw`flex-row items-center mb-4`}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={tw`text-xl mr-4`}>←</Text>
        </TouchableOpacity>
        <Text style={tw`text-lg font-bold flex-1 text-center`}>
          Notifications
        </Text>
        <View style={tw`w-6`} />
      </View>

      {/* Push Notifications */}
      <Text style={tw`text-sm font-semibold text-gray-500 mb-2`}>
        Push Notifications
      </Text>
      {pushNotifications.map(renderItem)}

      {/* Email Notifications */}
      <Text style={tw`text-sm font-semibold text-gray-500 mt-6 mb-2`}>
        Email Notifications
      </Text>
      {emailNotifications.map(renderItem)}
    </SafeAreaView>
  );
};

export default NotificationsScreen;
