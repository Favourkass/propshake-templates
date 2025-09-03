import React from "react";
import {
  View,
  Text,
  TouchableOpacity,
  Modal,
  Image,
} from "react-native";
import tw from "twrnc";
import { imagesAndIcons } from "../../constants/imagesAndIcons";

export default function PaymentDetailsBottomSheet({ 
  visible, 
  onClose, 
  paymentDetails 
}: any) {
  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
      onRequestClose={onClose}
    >
      <View style={tw`flex-1 justify-end bg-black/40`}>
        {/* Bottom Sheet */}
        <View style={tw`bg-white w-full rounded-t-2xl p-5`}>
          {/* Drag Handle (optional small bar) */}
          <View style={tw`items-center mb-4`}>
            <View style={tw`w-12 h-1.5 bg-gray-300 rounded-full`} />
          </View>

          {/* Success Section */}
          <View style={tw`items-center mb-6`}>
            <Image
              source={imagesAndIcons.succsIcon}
              style={tw`h-20 w-20 mb-3`}
              resizeMode="contain"
            />
            <Text style={tw`text-xl font-semibold text-gray-800`}>
              Payment Successful
            </Text>
            <Text style={tw`text-sm mt-3`}>Amount Paid</Text>
            <Text style={tw`text-2xl font-bold text-gray-900 mt-2`}>
              {paymentDetails.amount}
            </Text>
          </View>

          {/* Payment Info Table */}
          <View style={tw`rounded-xl overflow-hidden border border-[#EEEEEE] mb-6`}>
            <View style={tw`flex-row justify-between px-4 py-3 border-b border-[#EEEEEE]`}>
              <Text style={tw`text-gray-500`}>Payment ID</Text>
              <Text style={tw`text-black`}>{paymentDetails.id}</Text>
            </View>
            <View style={tw`flex-row justify-between px-4 py-3 border-b border-[#EEEEEE]`}>
              <Text style={tw`text-gray-500`}>Date</Text>
              <Text style={tw`text-black`}>{paymentDetails.date}</Text>
            </View>
            <View style={tw`flex-row justify-between px-4 py-3 border-b border-[#EEEEEE]`}>
              <Text style={tw`text-gray-500`}>Bill Type</Text>
              <Text style={tw`text-black`}>{paymentDetails.billType}</Text>
            </View>
            <View style={tw`flex-row justify-between px-4 py-3`}>
              <Text style={tw`text-gray-500`}>Status</Text>
              <Text style={tw`text-green-600`}>Successful</Text>
            </View>
          </View>

          {/* Buttons */}
          <View style={tw`flex-row justify-between`}>
            <TouchableOpacity style={tw`rounded-[20px] overflow-hidden`}>
              <Image
                source={imagesAndIcons.downloadIcon}
                style={tw`h-20 w-40`}
                resizeMode="contain"
              />
            </TouchableOpacity>

            <TouchableOpacity style={tw`rounded-[20px] overflow-hidden`}>
              <Image
                source={imagesAndIcons.shareBtn}
                style={tw`h-20 w-40`}
                resizeMode="contain"
              />
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
}
