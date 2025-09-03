import React from "react";
import { TouchableOpacity, Text, ActivityIndicator, ViewStyle, StyleProp } from "react-native";
import tw from "twrnc";

type Props = {
  text: string;
  onPress: () => void;
  isActive?: boolean;
  loading?: boolean;
  bgColorActive?: string;
  bgColorInactive?: string;
  textColorActive?: string;
  textColorInactive?: string;
  style?: StyleProp<ViewStyle>; // <-- added
};

export default function DynamicButton({
  text,
  onPress,
  isActive = true,
  loading = false,
  bgColorActive = "#F24A00",
  bgColorInactive = "#DCDCDC",
  textColorActive = "#FFFFFF",
  textColorInactive = "#7A7A7A",
  style, // <-- added
}: Props) {
  return (
    <TouchableOpacity
      style={[
        tw`py-3 rounded-[30px] items-center`,
        { backgroundColor: isActive ? bgColorActive : bgColorInactive },
        style, // <-- merge custom style
      ]}
      disabled={!isActive || loading}
      onPress={onPress}
    >
      {loading ? (
        <ActivityIndicator color={isActive ? textColorActive : textColorInactive} />
      ) : (
        <Text
          style={[
            tw`text-lg font-semibold`,
            { color: isActive ? textColorActive : textColorInactive },
          ]}
        >
          {text}
        </Text>
      )}
    </TouchableOpacity>
  );
}
