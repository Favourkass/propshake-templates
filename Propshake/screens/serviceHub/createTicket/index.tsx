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
import DynamicInput from "../../../components/Input";
import DynamicButton from "../../../components/button";
import { imagesAndIcons } from "../../../constants/imagesAndIcons";

// Categories with ID + name for FlatList
const categories = [
  { id: "1", name: "Maintenance/Service Issues" },
  { id: "2", name: "Electricity" },
  { id: "3", name: "Plumbing" },
  { id: "4", name: "Cleaning" },
  { id: "5", name: "Security" },
  { id: "6", name: "Other" },
];

const CreateTicketScreen = ({ navigation }: any) => {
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
    <View style={tw`flex-1 bg-white`}>
      {/* Header */}
      <View style={tw`flex-row items-center justify-between px-4 pt-16 pb-4`}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="close" size={24} color="black" />
        </TouchableOpacity>
        <Text style={tw`text-lg font-bold`}>Create Ticket</Text>
        <View style={tw`w-6`} />
      </View>

      {/* Form */}
      <ScrollView style={tw`px-4`} contentContainerStyle={tw`pb-32`}>
        {/* Ticket Category */}
        <Text style={tw`text-sm mb-2`}>Ticket Category</Text>
        <TouchableOpacity
          onPress={() => setCategoryModal(true)}
          style={tw`border border-gray-300 rounded-lg px-3 py-4 mb-4 flex-row justify-between items-center`} // increased height with py-5
        >
          <Text style={tw`text-gray-700`}>
            {category || "Select a Category"}
          </Text>
          <Ionicons name="chevron-down" size={18} color="gray" />
        </TouchableOpacity>

        {/* Short Title */}
        <DynamicInput
          placeholder="Short Title"
          value={title}
          onChangeText={setTitle}
        />

        <View style={tw`mb-4`}>
          {/* <Text style={tw`text-sm font-medium mb-2`}>Description</Text> */}
          <TextInput
            placeholder="Enter description"
            value={description}
            onChangeText={setDescription}
            multiline
            textAlignVertical="top" // keeps text aligned to the top
            style={tw`h-32 border border-gray-300 rounded-xl p-3 text-base`}
          />
        </View>

        {/* Attach Photo */}
        <TouchableOpacity
          onPress={pickImage}
          style={tw`rounded-lg px-3 py-3 mb-4 bg-[#AAD9F1] flex-row justify-center items-center`}
        >
         <Image source={imagesAndIcons.selectPhoto} style={tw`h-8 w-8`}/>
          <Text style={tw`ml-2 text-gray-800 font-medium`}>
            {photo ? "Change Photo" : "Attach Photo"}
          </Text>
        </TouchableOpacity>

        {photo && (
          <Image
            source={{ uri: photo }}
            style={tw`w-full h-40 rounded-lg mb-4`}
            resizeMode="cover"
          />
        )}

        {/* Location */}
        <DynamicInput
        label="Location"
          placeholder="Enter Location"
          value={location}
          onChangeText={setLocation}
        />
      </ScrollView>

      {/* Submit Button */}
      <View style={tw`absolute bottom-4 left-0 right-0 p-4 bg-white`}>
        <DynamicButton
          text="Create Ticket"
          onPress={() => {
            navigation.navigate('ticketSubmitted')
          }}
        />
      </View>

      {/* Category Bottom Sheet */}
      <Modal
        visible={categoryModal}
        transparent
        animationType="slide"
        onRequestClose={() => setCategoryModal(false)}
      >
        <Pressable
          style={tw`flex-1 bg-black/40`}
          onPress={() => setCategoryModal(false)}
        >
          <View style={tw`mt-auto bg-white rounded-t-2xl p-5 max-h-[80%]`}>
            <Text style={tw`text-lg font-bold mb-4`}>
              Select Ticket Category
            </Text>

            {/* Search */}
            <View
              style={tw`flex-row items-center border border-gray-300 rounded-lg px-3 py-2 mb-4`}
            >
              <Ionicons
                name="search-outline"
                size={18}
                color="#888"
                style={tw`mr-2`}
              />
              <TextInput
                value={search}
                onChangeText={setSearch}
                placeholder="Search category..."
                style={tw`flex-1 text-base`}
              />
            </View>

            {/* List */}
            <FlatList
              data={filteredCategories}
              keyExtractor={(item) => item.id}
              renderItem={({ item }) => {
                const isSelected = category === item.name;
                return (
                  <TouchableOpacity
                    onPress={() => {
                      setCategory(item.name);
                      setCategoryModal(false);
                    }}
                    style={tw`flex-row items-center border border-[#E6E8F2] rounded-lg px-3 py-4 mb-3`}
                  >
                    <Ionicons
                      name="pricetag-outline"
                      size={20}
                      color="#4B5563"
                    />
                    <Text style={tw`flex-1 text-base text-gray-800 ml-2`}>
                      {item.name}
                    </Text>
                    {isSelected ? (
                      <Ionicons
                        name="checkmark-circle"
                        size={20}
                        color="#F24A00"
                      />
                    ) : (
                      <Ionicons
                        name="ellipse-outline"
                        size={20}
                        color="#D1D5DB"
                      />
                    )}
                  </TouchableOpacity>
                );
              }}
              showsVerticalScrollIndicator={false}
            />
          </View>
        </Pressable>
      </Modal>
    </View>
  );
};

export default CreateTicketScreen;
