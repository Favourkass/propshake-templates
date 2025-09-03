import React, { useState } from "react";
import { View, TextInput, TouchableOpacity, Image, Text } from "react-native";
import tw from "twrnc";
import { imagesAndIcons } from "../constants/imagesAndIcons";

type Props = {
  label?: string;
  placeholder?: string;
  value: string;
  onChangeText: (text: string) => void;
  type?: "text" | "password";
  error?: string;
  multiline?: any;
  rightImage?: any;
  onRightImagePress?: () => void;
};

export default function DynamicInput({
  label,
  placeholder,
  value,
  onChangeText,
  type = "text",
  error,
  rightImage,
  onRightImagePress,
}: Props) {
  const [showPassword, setShowPassword] = useState(false);
  const [isFocused, setIsFocused] = useState(false);

  return (
    <View style={tw`mb-4`}>
      {label && <Text style={tw`mb-2`}>{label}</Text>}

      <View
        style={tw`flex-row items-center rounded-lg px-3 border ${
          isFocused ? "border-[#F24A00]" : "border-gray-300"
        }`}
      >
        <TextInput
          style={tw`flex-1 py-3 text-[13px] py-4`}
          placeholder={placeholder}
          value={value}
          onChangeText={onChangeText}
          secureTextEntry={type === "password" && !showPassword}
          autoCapitalize="none"
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          placeholderTextColor="#A0A0A0"
        />

        {type === "password" && !rightImage && (
          <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
            <Image
              source={showPassword ? imagesAndIcons.show : imagesAndIcons.hide}
              style={{ width: 20, height: 20, tintColor: "#F24A00" }}
              resizeMode="contain"
            />
          </TouchableOpacity>
        )}
        {rightImage && (
          <TouchableOpacity onPress={onRightImagePress}>
            <Image
              source={rightImage}
              style={{ width: 20, height: 20 }}
              resizeMode="contain"
            />
          </TouchableOpacity>
        )}
      </View>

      {error ? (
        <Text style={tw`text-red-500 mt-1 text-sm`}>{error}</Text>
      ) : null}
    </View>
  );
}
