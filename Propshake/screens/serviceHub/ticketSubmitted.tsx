// screens/CreateTicketScreen.tsx
import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  TextInput,
  ScrollView,
  Image,
  Modal,
  FlatList,
  Pressable,
} from "react-native";
import tw from "twrnc";
import * as ImagePicker from "expo-image-picker";
import { Ionicons } from "@expo/vector-icons";
import DynamicButton from "../../components/button";

// Categories with ID + name for FlatList
const categories = [
  { id: "1", name: "Maintenance/Service Issues" },
  { id: "2", name: "Electricity" },
  { id: "3", name: "Plumbing" },
  { id: "4", name: "Cleaning" },
  { id: "5", name: "Security" },
  { id: "6", name: "Other" },
];

const TicketSubmitted = ({ navigation }: any) => {
  const [category, setCategory] = useState<string>("");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [location, setLocation] = useState("");
  const [photo, setPhoto] = useState<string | null>(null);

  const [categoryModal, setCategoryModal] = useState(false);
  const [search, setSearch] = useState("");

  // Filter categories
  const filteredCategories = categories.filter((c) =>
    c.name.toLowerCase().includes(search.toLowerCase())
  );

  // Image Picker
  const pickImage = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      quality: 0.7,
    });

    if (!result.canceled) {
      setPhoto(result.assets[0].uri);
    }
  };

  return (
    <View style={tw`flex-1 bg-white px-4`}>
      {/* Header */}
      <View style={tw`flex-row items-center justify-between px-4 pt-16 pb-4`}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="close" size={24} color="black" />
        </TouchableOpacity>
        <Text style={tw`text-lg font-bold`}>Ticket Submitted</Text>
        <View style={tw`w-6`} />
      </View>

      {/* Success Message */}
      <Text style={tw`text-center text-base mb-6`}>
        Your ticket has been successfully submitted. You can track its progress
        in the ‘My tickets’ Tab.
      </Text>

      {/* Details */}
      <ScrollView style={tw`px-4`} contentContainerStyle={tw`pb-40`}>
        <View
          style={tw`rounded-xl overflow-hidden border border-[#EEEEEE] mb-6`}
        >
          <View
            style={tw`flex-row justify-between px-4 py-3 border-b border-[#EEEEEE]`}
          >
            <Text style={tw`text-gray-500`}>Payment ID</Text>
            <Text style={tw`text-black`}>#123456</Text>
          </View>
          <View
            style={tw`flex-row justify-between px-4 py-3 border-b border-[#EEEEEE]`}
          >
            <Text style={tw`text-gray-500`}>Date</Text>
            <Text style={tw`text-black`}>Aug 15, 2025, 12:30 AM</Text>
          </View>
          <View
            style={tw`flex-row justify-between px-4 py-3 border-b border-[#EEEEEE]`}
          >
            <Text style={tw`text-gray-500`}>Bill Type</Text>
            <Text style={tw`text-black`}>Service Charge</Text>
          </View>
          <View style={tw`flex-row justify-between px-4 py-3`}>
            <Text style={tw`text-gray-500`}>Status</Text>
            <Text style={tw`text-green-600`}>Successful</Text>
          </View>
        </View>
      </ScrollView>

      {/* Buttons */}
      <View style={tw`absolute bottom-16 left-0 right-0 px-10 bg-white`}>
        {/* Primary Button */}
        <DynamicButton
          text="View My Tickets"
          onPress={() => navigation.navigate("MyTickets")}
        />

        {/* Inverse Button */}
        <TouchableOpacity
          onPress={() => navigation.navigate("Home")}
          style={tw`mt-3 border border-[#F24A00] py-4 rounded-full`}
        >
          <Text style={tw`text-center text-base font-bold text-[#F24A00]`}>
            Create Another Ticket
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default TicketSubmitted;
