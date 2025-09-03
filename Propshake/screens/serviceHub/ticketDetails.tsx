// screens/TicketDetailsScreen.tsx
import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  Image,
  ScrollView,
  TextInput,
} from "react-native";
import tw from "twrnc";
import { imagesAndIcons } from "../../constants/imagesAndIcons";

const TicketDetailsScreen = ({ navigation }: any) => {
  const [expanded, setExpanded] = useState(false);

  return (
    <View style={tw`flex-1 bg-white`}>
      {/* Header */}
      <View style={tw`flex-row items-center px-4 pt-16 pb-4`}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Image source={imagesAndIcons.arrowLeft} style={tw`w-5 h-5`} />
        </TouchableOpacity>
        <Text style={tw`flex-1 text-center text-lg font-bold`}>
          Ticket Details
        </Text>
        <View style={tw`w-5`} />
      </View>

      <ScrollView
        style={tw`px-4`}
        contentContainerStyle={tw`pb-32`}
        showsVerticalScrollIndicator={false}
      >
        {/* Ticket ID */}
        <Text style={tw`text-base font-semibold mb-2`}>Ticket #123450</Text>

        {/* Description */}
        <Text style={tw`text-gray-600 mb-4`}>
          The kitchen faucet is leaking continuously, even when turned off. This
          is causing water wastage and needs immediate attention.
        </Text>

        {/* Photo */}
        <Image
          source={imagesAndIcons.faucet}
          style={tw`w-full h-40 rounded-xl mb-6`}
          resizeMode="cover"
        />

        {/* Ticket Status */}
        <View style={tw`rounded-xl bg-white mb-6`}>
          {/* Header row: status title + close ticket */}
          <View style={tw`flex-row justify-between items-center mb-2`}>
            <Text>Ticket Status</Text>
            <TouchableOpacity
              style={tw`bg-[#F24A00] px-4 py-2 rounded-full`}
              onPress={() => console.log("Close Ticket")}
            >
              <Text style={tw`text-white text-sm font-bold`}>Close Ticket</Text>
            </TouchableOpacity>
          </View>

          {/* Status pill + expand arrow */}
          <TouchableOpacity
            style={tw`flex-row justify-between items-center`}
            onPress={() => setExpanded(!expanded)}
          >
            <View style={tw`flex-row`}>
              <Image
                source={imagesAndIcons.fixIcon}
                style={tw`w-9 h-9 mr-3 mt-1`}
              />
              <View>
                <Text style={tw`text-gray-800 font-semibold`}>
                  Leaking faucet in the kitchen
                </Text>
                {/* Status pill */}
                <View
                  style={tw.style(
                    "flex-row items-center px-2  rounded-full w-26 mt-1",
                    "bg-orange-100" // same look expanded/collapsed in your snippet
                  )}
                >
                  <View
                    style={[
                      tw`rounded-full mr-2`,
                      { width: 6, height: 6, backgroundColor: "#FDA803" },
                    ]}
                  />
                  <Text style={tw`text-sm text-orange-600`}>In Progress</Text>
                </View>
              </View>
            </View>

            <Image
              source={
                expanded ? imagesAndIcons.arrowDown : imagesAndIcons.arrowRight
              }
              style={tw`w-4 h-4 ml-2`}
            />
          </TouchableOpacity>

          {expanded && (
            <View style={tw`mt-3`}>
              {/* Open */}
              <View style={tw`flex-row items-start mb-4`}>
                <Image
                  source={imagesAndIcons.openIcon}
                  style={tw`w-8 h-8 mr-3 mt-1`}
                />
                <View>
                  <Text style={tw`text-sm font-semibold text-gray-800`}>
                    Open
                  </Text>
                  <Text style={tw`text-xs text-gray-500`}>
                    Aug 15, 2025, 10:30 AM
                  </Text>
                </View>
              </View>

              {/* In Progress with dot */}
              <View style={tw`flex-row items-start mb-4`}>
                <Image
                  source={imagesAndIcons.inProgress}
                  style={tw`w-8 h-8 mr-3 mt-1`}
                />
                <View>
                  <View style={tw`flex-row items-center`}>
                    <Text style={tw`text-sm font-semibold text-gray-800`}>
                      In Progress
                    </Text>
                  </View>
                  <Text style={tw`text-xs text-gray-500`}>
                    Aug 15, 2025, 11:00 AM
                  </Text>
                </View>
              </View>

              {/* Closed */}
              <View style={tw`flex-row items-start mb-4`}>
                <Image
                  source={imagesAndIcons.closed}
                  style={tw`w-8 h-8 mr-3 mt-1`}
                />
                <View>
                  <Text style={tw`text-sm font-semibold text-gray-800`}>
                    Closed
                  </Text>
                  <Text style={tw`text-xs text-gray-500`}>
                    Aug 15, 2025, 1:00 PM
                  </Text>
                </View>
              </View>

              {/* Resolved */}
              <View style={tw`flex-row items-start`}>
                <Image
                  source={imagesAndIcons.resolvedIcon}
                  style={tw`w-8 h-8 mr-3 mt-1`}
                />
                <View>
                  <Text style={tw`text-sm font-semibold text-gray-800`}>
                    Resolved
                  </Text>
                  <Text style={tw`text-xs text-gray-500`}>
                    Aug 15, 2025, 2:00 PM
                  </Text>
                </View>
              </View>
            </View>
          )}
        </View>

        {/* Comments */}
        <Text style={tw`text-base font-semibold mb-3`}>Comments</Text>
        <View style={tw`flex-row`}>
          {/* Left badge */}
          <View
            style={[
              tw`w-8 h-8 rounded-full items-center justify-center mr-3`,
              { backgroundColor: "#C3EAFC" },
            ]}
          >
            <Text style={[tw`font-bold`, { color: "#10AAF1" }]}>
              {`Estate Management`.charAt(0)}
            </Text>
          </View>

          {/* Right content */}
          <View style={tw`flex-1`}>
            <View style={tw`flex-row items-center`}>
              <Text style={tw`text-gray-800 font-medium`}>
                Estate Management
              </Text>
              <Text style={tw`text-gray-500 text-sm ml-2`}>
                Aug 15, 2025, 11:00 AM
              </Text>
            </View>
            <Text style={tw`text-gray-600 mb-4 mt-2`}>
              Ticket assigned to technician, expected to arrive within 2 hours
            </Text>
          </View>
        </View>

        {/* Add Comment */}
        <View style={tw`flex-row items-center`}>
          {/* User initial badge */}
          <View
            style={[
              tw`w-9 h-9 rounded-full items-center justify-center mr-3`,
              { backgroundColor: "#D9CEFB" },
            ]}
          >
            <Text style={[tw`font-bold text-lg`, { color: "#653AEA" }]}>
              {`Favour`.charAt(0)}
            </Text>
          </View>

          {/* Comment input wrapper */}
          <View
            style={tw`flex-row items-center border border-gray-200 rounded-xl px-3 py-3 flex-1`}
          >
            <TextInput
              placeholder="Add a Comment"
              style={tw`flex-1 text-base`}
              placeholderTextColor="#9CA3AF"
            />

            <TouchableOpacity>
              <Image source={imagesAndIcons.send} style={tw`w-6 h-6 ml-2`} />
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>

      {/* Close Ticket Button */}
    </View>
  );
};

export default TicketDetailsScreen;
