// components/Toast.tsx
import React, { useEffect, useRef } from "react";
import { View, Text, TouchableOpacity, Animated, Image } from "react-native";
import tw from "twrnc";
import { imagesAndIcons } from "../constants/imagesAndIcons";

type ToastProps = {
  type: "success" | "error";
  message: string;
  onClose?: () => void;
};

const Toast: React.FC<ToastProps> = ({ type, message, onClose }) => {
  const slideAnim = useRef(new Animated.Value(-100)).current;

  useEffect(() => {
    // Animate slide-in
    Animated.timing(slideAnim, {
      toValue: 0,
      duration: 300,
      useNativeDriver: true,
    }).start();

    // Auto-close after 3 secs
    const timer = setTimeout(() => {
      handleClose();
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  const handleClose = () => {
    // Animate slide-out
    Animated.timing(slideAnim, {
      toValue: -100,
      duration: 300,
      useNativeDriver: true,
    }).start(() => {
      if (onClose) onClose();
    });
  };

  const colors =
    type === "error"
      ? {
          bg: "#FFE3E6",
          text: "#EB001B",
          icon: imagesAndIcons.closecircle,
          bar: "#EB001B",
        }
      : {
          bg: "#E4F6E2",
          text: "#5FCE55",
          icon: imagesAndIcons.checkmarkcircle,
          bar: "#5FCE55",
        };

  return (
    <Animated.View
      style={[
        tw`absolute top-10 self-center w-11/12 rounded-md flex-row items-center px-3 py-3 mt-6`,
        {
          backgroundColor: colors.bg,
          transform: [{ translateY: slideAnim }],
        },
      ]}
    >
      {/* Left vertical bar */}
      <View
        style={{
          position: "absolute",
          left: 0,
          top: 0,
          bottom: 0,
          width: 4,
          backgroundColor: colors.bar,
          borderTopLeftRadius: 6,
          borderBottomLeftRadius: 6,
        }}
      />

      {/* Icon */}
      <Image
        source={colors.icon}
        style={{ width: 20, height: 20, marginLeft: 12, resizeMode: "contain" }}
      />

      {/* Message */}
      <Text
        style={[
          tw`flex-1 ml-2 text-[14px] font-medium`,
          { color: colors.text },
        ]}
        numberOfLines={1}
      >
        {message}
      </Text>

      {/* Close Button */}
      <TouchableOpacity onPress={handleClose}>
        <Image
          source={imagesAndIcons.X}
          style={{
            width: 18,
            height: 18,
            resizeMode: "contain",
            tintColor: type === "error" ? "#EB001B" : undefined,
          }}
        />
      </TouchableOpacity>
    </Animated.View>
  );
};

export default Toast;
