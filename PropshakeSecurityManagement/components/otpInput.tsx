// components/OtpInput.tsx
import React, { useRef, useState } from "react";
import { View, TextInput, TextInputProps } from "react-native";
import tw from "twrnc";

interface OtpInputProps {
  length?: number;
  onChangeCode?: (code: string) => void;
}

const OtpInput: React.FC<OtpInputProps> = ({
  length = 6,
  onChangeCode,
}) => {
  const [otp, setOtp] = useState<string[]>(Array(length).fill(""));
  const [activeIndex, setActiveIndex] = useState(0);
  const inputsRef = useRef<Array<TextInput | null>>([]);

  const handleChange = (text: string, index: number) => {
    const newOtp = [...otp];
    newOtp[index] = text;

    setOtp(newOtp);
    onChangeCode?.(newOtp.join(""));

    if (text && index < length - 1) {
      inputsRef.current[index + 1]?.focus();
    }
  };

  const handleKeyPress = (e: any, index: number) => {
    if (e.nativeEvent.key === "Backspace" && !otp[index] && index > 0) {
      inputsRef.current[index - 1]?.focus();
    }
  };

  return (
    <View style={tw`flex-row justify-between`}>
      {Array(length)
        .fill(0)
        .map((_, index) => (
          <TextInput
            key={index}
            ref={(ref:any) => (inputsRef.current[index] = ref)}
            style={[
              tw`w-12 h-14 text-center rounded-md border`,
              {
                borderColor:
                  activeIndex === index ? "#F24A00" : "#D1D5DB", // gray-300
                fontSize: 18,
              },
            ]}
            keyboardType="number-pad"
            maxLength={1}
            value={otp[index]}
            onChangeText={(text) => handleChange(text, index)}
            onFocus={() => setActiveIndex(index)}
            onKeyPress={(e) => handleKeyPress(e, index)}
          />
        ))}
    </View>
  );
};

export default OtpInput;
