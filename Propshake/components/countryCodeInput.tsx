// countryCodeInput.tsx
import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  Pressable,
  Modal,
  FlatList,
  TouchableOpacity,
  StyleSheet,
} from "react-native";
import tw from "twrnc";

interface Country {
  code: string;
  dial_code: string;
}

const countries: Country[] = [
  { code: "US", dial_code: "+1" },
  { code: "GB", dial_code: "+44" },
  { code: "NG", dial_code: "+234" },
  { code: "IN", dial_code: "+91" },
];

export const PhoneInput: React.FC<{ onChangePhone?: (value: string) => void }> = ({
  onChangePhone,
}) => {
  const [selectedCode, setSelectedCode] = useState("+234");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [showModal, setShowModal] = useState(false);

  const selectCountry = (dial_code: string) => {
    setSelectedCode(dial_code);
    setShowModal(false);
  };

  const handleChange = (val: string) => {
    setPhoneNumber(val);
    onChangePhone?.(val);
  };

  return (
    <>
      <View style={[tw`flex-row items-center`, styles.wrapper]}>
        {/* Country Code Selector */}
        <Pressable
          style={styles.countryPicker}
          onPress={() => setShowModal(true)}
        >
          <Text style={styles.pickerText}>{selectedCode} ▼</Text>
        </Pressable>

        {/* Divider */}
        <View style={styles.divider} />

        {/* Phone Number Input */}
        <TextInput
          style={[tw`flex-1 px-3`, styles.phoneInput]}
          placeholder="Enter phone number"
          keyboardType="phone-pad"
           placeholderTextColor="black"
          value={phoneNumber}
          onChangeText={handleChange}
        />
      </View>

      {/* Country Code Modal */}
      <Modal
        visible={showModal}
        transparent
        animationType="slide"
        onRequestClose={() => setShowModal(false)}
      >
        <Pressable
          style={styles.modalOverlay}
          onPress={() => setShowModal(false)}
        >
          <View style={styles.modalContent}>
            <FlatList
              data={countries}
              keyExtractor={(item) => item.code}
              renderItem={({ item }) => (
                <TouchableOpacity
                  style={styles.countryItem}
                  onPress={() => selectCountry(item.dial_code)}
                >
                  <Text style={styles.countryText}>
                    {item.code} ({item.dial_code})
                  </Text>
                </TouchableOpacity>
              )}
            />
          </View>
        </Pressable>
      </Modal>
    </>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 10,
    overflow: "hidden",
    height: 50, // taller input
  },
  countryPicker: {
    width: "25%",
    backgroundColor: "#fff",
    justifyContent: "center",
    alignItems: "center",
    paddingVertical: 8,
  },
  pickerText: {
    fontSize: 14,
  },
  divider: {
    width: 1,
    backgroundColor: "#ccc",
    height: "70%",
  },
  phoneInput: {
    fontSize: 14,
    height: "100%",
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.3)",
    justifyContent: "center",
    padding: 20,
  },
  modalContent: {
    backgroundColor: "#fff",
    borderRadius: 8,
    maxHeight: "50%",
    paddingVertical: 10,
  },
  countryItem: {
    padding: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
  },
  countryText: {
    fontSize: 16,
  },
});
