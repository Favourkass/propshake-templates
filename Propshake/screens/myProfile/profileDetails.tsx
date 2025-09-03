import { View, Text, TouchableOpacity, Image } from "react-native";
import tw from "twrnc";
import { imagesAndIcons } from "../../constants/imagesAndIcons";

export  const MemberProfile = ({ navigation, member }: any) => {
  const isActive = member.status === "active";

  return (
    <View style={tw`flex-1 bg-white px-5`}>
      {/* Header */}
      <View style={tw`flex-row items-center justify-between mb-6 mt-4`}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Image
            source={imagesAndIcons.arrowLeft}
            style={tw`w-6 h-6`}
            resizeMode="contain"
          />
        </TouchableOpacity>
        <Text style={tw`text-xl font-bold text-center flex-1`}>
          Home Circle
        </Text>
        <View style={tw`w-6`} />
      </View>

      {/* Member Card */}
      <View
        style={tw.style(
          "rounded-xl p-4 mb-6",
          isActive
            ? "bg-[#F3F9FF] border border-[#0A84FF]"
            : "bg-[#F9FAFB] border border-gray-200"
        )}
      >
        {/* Name + Status */}
        <Text style={tw`text-lg font-semibold mb-1`}>
          {member.name}
        </Text>
        <Text style={tw`text-sm text-gray-500 mb-2`}>
          {member.phone}
        </Text>
        <View
          style={tw.style(
            "px-2 py-0.5 rounded-full self-start",
            isActive ? "bg-[#22C55E1A]" : "bg-gray-200"
          )}
        >
          <Text
            style={tw.style(
              "text-xs font-medium",
              isActive ? "text-[#16A34A]" : "text-gray-600"
            )}
          >
            {isActive ? "Active" : "Inactive"}
          </Text>
        </View>
      </View>

      {/* Info Fields */}
      <View style={tw`mb-4`}>
        <Text style={tw`text-sm text-gray-500`}>Access Type</Text>
        <Text style={tw`text-base font-medium`}>
          {isActive ? "Recurring Access" : "Unlimited Access"}
        </Text>
      </View>

      <View style={tw`mb-4`}>
        <Text style={tw`text-sm text-gray-500`}>Access Code</Text>
        <Text style={tw`text-base font-medium`}>{member.accessCode}</Text>
      </View>

      <View style={tw`mb-4`}>
        <Text style={tw`text-sm text-gray-500`}>Date Added</Text>
        <Text style={tw`text-base font-medium`}>{member.dateAdded}</Text>
      </View>

      <View style={tw`mb-10`}>
        <Text style={tw`text-sm text-gray-500`}>Visit Schedule</Text>
        <Text style={tw`text-base font-medium`}>
          {isActive ? member.schedule : "Unlimited Visits"}
        </Text>
      </View>

      {/* Bottom Button */}
      <View style={tw`absolute bottom-0 left-0 right-0 p-5 bg-white border-t border-gray-200`}>
        <TouchableOpacity
          style={tw`bg-red-500 py-4 rounded-xl`}
          onPress={() => {}}
        >
          <Text style={tw`text-white text-center font-semibold text-base`}>
            Remove Member
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};
