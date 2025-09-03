import React from "react";
import { View, Text, TouchableOpacity, ScrollView, Image } from "react-native";
import tw from "twrnc";
import { Copy, Share2 } from "lucide-react-native";
import { imagesAndIcons } from "../../constants/imagesAndIcons";

export default function AccessCodeScreen({navigation}:any) {
  return (
    <ScrollView contentContainerStyle={tw`flex-grow bg-white px-4 pt-12`}>
      {/* Header */}
      <View style={tw`flex-row justify-between items-center mb-4`}>
        <Text style={tw`text-lg font-bold text-gray-900`}>Access Code</Text>
        <TouchableOpacity onPress={()=>{
            navigation.goBack()
        }}>
          <Text style={tw`text-lg text-gray-500`}>✕</Text>
        </TouchableOpacity>
      </View>
      <View style={tw`h-[1px] bg-gray-200 mb-6`} />

      {/* Success Icon & Title */}
      <View style={tw`items-center mb-6`}>
        <Image source={imagesAndIcons.succsIcon} style={tw`h-24 w-24`} />
        <Text style={tw`text-base font-semibold text-gray-800 mt-2`}>
          Code Generated Successfully
        </Text>
      </View>

      {/* Guest Info */}
      <View style={tw`bg-[#F6F6F680] rounded-xl p-4 mb-6`}>
        <View style={tw`flex-row justify-between mb-2`}>
          <Text style={{ color: "#979797" }}>Guest Name</Text>
          <Text style={tw`text-black`}>Somna Okafor</Text>
        </View>
        <View style={tw`flex-row justify-between mb-2`}>
          <Text style={{ color: "#979797" }}>Pass Type</Text>
          <Text style={tw`text-black`}>Multi Pass</Text>
        </View>
        <View style={tw`flex-row justify-between mb-2`}>
          <Text style={{ color: "#979797" }}>Valid From</Text>
          <Text style={tw`text-black`}>Aug 12, 2025, 1:02 PM</Text>
        </View>
        <View style={tw`flex-row justify-between mb-2`}>
          <Text style={{ color: "#979797" }}>Valid Until</Text>
          <Text style={tw`text-black`}>Aug 14, 2025, 1:02 PM</Text>
        </View>
        <View style={tw`flex-row justify-between`}>
          <Text style={{ color: "#979797" }}>Reason</Text>
          <Text style={tw`text-black`}>Family Visit</Text>
        </View>
      </View>

      {/* Access Code Box */}
      <View
        style={[
          tw`rounded-xl p-4 mb-6`,
          { borderWidth: 1, borderStyle: "dashed", borderColor: "#CBCBCB" },
        ]}
      >
        <View style={tw`items-center mb-4`}>
          <Text style={tw`text-sm text-gray-500 mb-2`}>Access Code</Text>
          <Text style={tw`text-2xl font-bold text-gray-900 tracking-widest`}>
            G7K-9M2
          </Text>
          <View style={[tw`flex-row justify-between mt-3`,{width:'100%'}]}>
            <TouchableOpacity style={tw`rounded-[20px] overflow-hidden`}>
              <Image
                source={imagesAndIcons.copy}
                style={tw`h-20 w-40`}
                resizeMode="contain"
              />
            </TouchableOpacity>

            <TouchableOpacity style={tw`rounded-[20px] overflow-hidden`}>
              <Image
                source={imagesAndIcons.shareBtn}
                style={tw`h-19 w-40`}
                resizeMode="contain"
              />
            </TouchableOpacity>
          </View>
        </View>
      </View>

      {/* Message Preview */}
      <View style={tw`bg-[#F6F6F680] rounded-xl p-4`}>
        <Text style={tw`text-sm font-semibold text-gray-700 mb-2`}>
          Message Preview
        </Text>
        <View style={tw`bg-[#FEFEFE] rounded-lg p-4`}>
          <Text style={tw`text-gray-700 text-sm`}>
            Hi Somna,{"\n\n"}
            Your visitor’s access code for Victoria Crest Estate is{" "}
            <Text style={tw`font-semibold`}>G7K-9M2</Text>. Valid from{" "}
            <Text style={tw`font-semibold`}>Aug 12th, 1:02PM</Text> until{" "}
            <Text style={tw`font-semibold`}>Aug 14th, 1:02PM</Text>.{"\n\n"}
            Please show this code at the gate upon arrival.{"\n\n"}
            <Text style={tw`text-gray-500 text-xs`}>Powered by PropShake</Text>
          </Text>
        </View>
      </View>
    </ScrollView>
  );
}
