import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  TextInput,
  FlatList,
  Modal,
  Pressable,
  Image,
} from "react-native";
import tw from "twrnc";
import { Ionicons } from "@expo/vector-icons";
import DynamicInput from "../../components/Input"; // adjust import
import { imagesAndIcons } from "../../constants/imagesAndIcons";
import DynamicButton from "../../components/button";
import api from "../../constants/api";
import Toast from "react-native-toast-message";

// Example data

const apartments = [
  { id: "1", name: "Block A" },
  { id: "2", name: "Block B" },
  { id: "3", name: "Penthouse" },
  { id: "4", name: "Duplex" },
];

export default function JoinEstateScreen({ navigation }: any) {
  const [estate, setEstate] = useState<string | null>(null);
  const [estateId, setEstateId] = useState<string | null>(null);
  const [apartment, setApartment] = useState<string | null>(null);
  const [street, setStreet] = useState("");
  const [house, setHouse] = useState("");
  const [search, setSearch] = useState("");
  const [estates, setEstates] = useState<any[]>([]);
  const [loadingEstates, setLoadingEstates] = useState(false);
  const [activeSelect, setActiveSelect] = useState<
    "estate" | "apartment" | null
  >(null);
  const [isVisible, setIsVisible] = useState(false);

  const openSheet = (type: "estate" | "apartment") => {
    setActiveSelect(type);
    setSearch("");
    setIsVisible(true);
  };

  const closeSheet = () => {
    setIsVisible(false);
  };

  const data = activeSelect === "estate" ? estates : apartments;
  const selectedValue = activeSelect === "estate" ? estate : apartment;
  const setSelectedValue = activeSelect === "estate" ? setEstate : setApartment;

  const filteredData = data.filter((e) =>
    e.name.toLowerCase().includes(search.toLowerCase())
  );
  useEffect(() => {
    const fetchEstates = async () => {
      try {
        setLoadingEstates(true);
        const response = await api.get("/api/resident/all/estates");
        // Assuming response.data looks like: [{ id: "1", name: "Estate A" }, ...]
        setEstates(response.data.estates);
      } catch (error: any) {
        console.error(
          "Failed to load estates",
          error.response?.data || error.message
        );
      } finally {
        setLoadingEstates(false);
      }
    };

    fetchEstates();
  }, []);
  const joinEstate = async () => {
    if (!estate) return;
    setLoadingEstates(true);
    try {
      const payload = {
        estate_id: estate,
        apartment_id: apartment || "",
        steet_name: street,
        house_number: house,
      };

      const res = await api.post("/api/resident/join/estate", payload);
      Toast.show({
        type: "success",
        text1: "Success",
        text2: res.data?.message || "Joined Estate Successfully",
      });
      navigation.navigate("Main");
    } catch (err: any) {
      console.error("Join estate failed:", err);
      Toast.show({
        type: "error",
        text1: "error",
        text2: err.response?.data?.message || "Unable to join an Estate",
      });
    } finally {
      setLoadingEstates(false);
    }
  };

  const renderItem = ({ item }: any) => {
    const isSelected = selectedValue === item.id;
    return (
      <TouchableOpacity
        onPress={() => {
          setSelectedValue(item.id);
          //   closeSheet();
        }}
        style={tw`flex-row items-center border border-[#E6E8F2] rounded-lg px-3 py-4 mb-3`}
      >
        <Image source={imagesAndIcons.houseIcon} style={tw`h-6 w-6`} />
        <Text style={tw`flex-1 text-base text-gray-800 ml-2`}>{item.name}</Text>
        {isSelected ? (
          <Image source={imagesAndIcons.Checkbox} style={tw`h-5 w-5`} />
        ) : (
          <Image source={imagesAndIcons.uncheck} style={tw`h-5 w-5`} />
        )}
      </TouchableOpacity>
    );
  };

  return (
    <View style={tw`flex-1 bg-white mt-10`}>
      {/* Content */}
      <View style={tw`flex-1 p-6 pb-28`}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={tw`mb-8`}>
          <Image
            source={imagesAndIcons.arrowLeft}
            style={tw`w-8 h-8`}
            resizeMode="contain"
          />
        </TouchableOpacity>

        <Text style={[tw`text-2xl font-bold mb-2`, { marginTop: -10 }]}>
          Join an Estate
        </Text>
        <Text style={tw`text-[#979797] mb-5`}>
          Select your estate from the list below to connect with your community
          and access all resident features.
        </Text>

        {/* Select Estate */}
        <Text style={tw`mb-2`}>Estate Name</Text>
        <TouchableOpacity
          style={tw`border border-gray-300 rounded-lg px-4 py-4 mb-4 flex-row justify-between items-center`}
          onPress={() => openSheet("estate")}
        >
          <Text style={tw`text-gray-700`}>
            {estate
              ? estates.find((e) => e.id === estate)?.name
              : "Select Estate"}
          </Text>
          <Ionicons name="chevron-down" size={18} color="#888" />
        </TouchableOpacity>

        {/* Street Input */}
        <DynamicInput
          label="Street Name"
          placeholder="Enter Street Name"
          value={street}
          onChangeText={setStreet}
          type="text"
        />

        {/* House Number Input */}
        <DynamicInput
          label="House Number"
          placeholder="Enter House Number"
          value={house}
          onChangeText={setHouse}
          type="text"
        />

        {/* Select Apartment */}
        <Text style={tw`mb-2`}>Select Apartment (optional)</Text>
        <TouchableOpacity
          style={tw`border border-gray-300 rounded-lg px-4 py-4 mb-4 flex-row justify-between items-center`}
          onPress={() => openSheet("apartment")}
        >
          <Text style={tw`text-gray-700`}>
            {apartment
              ? apartments.find((a) => a.id === apartment)?.name
              : "Select Apartment"}
          </Text>
          <Ionicons name="chevron-down" size={18} color="#888" />
        </TouchableOpacity>
      </View>

      {/* Fixed Button */}
      <View style={tw`absolute bottom-6 left-6 right-6`}>
        <DynamicButton
          text="Join Now"
          onPress={() => {
            joinEstate();
            // navigation.navigate("Main");
          }}
          loading={loadingEstates}
        />
      </View>

      {/* Modal */}
      <Modal
        visible={isVisible}
        transparent
        animationType="slide"
        onRequestClose={closeSheet}
      >
        <Pressable style={tw`flex-1 bg-black/40`} onPress={closeSheet}>
          <View style={tw`mt-auto bg-white rounded-t-2xl p-5 max-h-[80%]`}>
            <Text style={tw`text-lg font-bold mb-4`}>
              {activeSelect === "estate" ? "Select Estate" : "Select Apartment"}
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
                placeholder={`Search ${activeSelect}...`}
                style={tw`flex-1 text-base`}
              />
            </View>

            {/* List */}
            <FlatList
              data={filteredData}
              keyExtractor={(item) => item.id}
              renderItem={renderItem}
              showsVerticalScrollIndicator={false}
            />
          </View>
        </Pressable>
      </Modal>
    </View>
  );
}
