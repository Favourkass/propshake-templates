import React, { useEffect, useMemo, useState } from "react";
import {
  View,
  Text,
  Image,
  ImageBackground,
  TouchableOpacity,
  ScrollView,
  Platform,
  SafeAreaView,
} from "react-native";
import tw from "twrnc";
import DynamicButton from "../../components/button";
import { imagesAndIcons } from "../../constants/imagesAndIcons";
import { useFonts } from "expo-font";
import { useSatoshiFont } from "../../fonts-controllr";
import api from "../../constants/api";

type NewsItem = {
  body: any;
  id: string;
  category: "Estate Management" | "Security Team" | "Community Board";
  title: string;
  timeAgo: string;
};

export default function HomeScreen({ navigation }: any) {
  // TODO: wire these to real user/estate state
  const pendingApproval = false; // when inEstate === true and still pending
  const fontsLoaded = useSatoshiFont();
  const [dashboard, setDashboard] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [estates, setEstates] = useState<any[]>([]);
  const [loadingEstates, setLoadingEstates] = useState(false);

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        setLoading(true);
        const res = await api.get("/api/resident/dashboard");
        setDashboard(res.data.data); // contains estate, joined_estate_status, news, etc.
      } catch (err: any) {
        console.error(
          "Failed to fetch dashboard",
          err.response?.data || err.message
        );
      } finally {
        setLoading(false);
      }
    };

    fetchDashboard();
  }, []);

  const categoryBadge = (cat: NewsItem["category"]) => {
    switch (cat) {
      case "Estate Management":
        return { bg: "#C3EAFC", fg: "#10AAF1", letter: "E" };
      case "Security Team":
        return { bg: "#D9CEFB", fg: "#653AEA", letter: "S" };
      default:
        return { bg: "#FBFBCE", fg: "#D5D501", letter: "C" };
    }
  };
  const news: NewsItem[] = dashboard?.recent_news || [];
  const inEstate = dashboard?.joined_estate_status || false;
  const estate = dashboard?.estate;
  const userName = dashboard?.user?.first_name || "Resident";

  return (
    <ScrollView
      style={tw`flex-1 bg-[#F8F8F8]`}
      contentContainerStyle={tw`pb-8`}
      keyboardShouldPersistTaps="handled"
    >
      <SafeAreaView>
        {/* Header */}
        <View
          style={tw`flex-row items-center justify-between px-5 pt-4 ${
            Platform.OS === "ios" ? "mt-1" : "mt-10"
          }`}
        >
          {/* Left: Filter */}
          <Image source={imagesAndIcons.filter} style={tw`w-6 h-6`} />

          {/* Middle: Username + Estate */}
          <View style={tw`flex-1 mx-4`}>
            {/* Username */}
            <Text style={tw`text-base`}>Hi {userName},</Text>

            {/* Estate row: house + address */}
            {inEstate && estate ? (
              <View style={tw`flex-row items-center mt-`}>
                <Image
                  source={imagesAndIcons.houseTwo}
                  style={tw`h-4 w-4 mr-2`}
                />
                <Text style={tw`text-xs text-gray-500`}>
                  {estate.address}, {estate.state}, {estate.country}
                </Text>
              </View>
            ) : null}
          </View>

          {/* Right: Bell */}
          <Image source={imagesAndIcons.bellIcon} style={tw`w-6 h-6`} />
        </View>

        {/* Card background (Outstanding Payments) */}
        <ImageBackground
          source={imagesAndIcons.backgroundImage}
          imageStyle={tw`rounded-xl`}
          style={tw`mx-5 mt-4 rounded-xl overflow-hidden p-4`}
          resizeMode="cover"
        >
          {/* Top row: title + green status */}
          {/* Outstanding Payments */}
          <View style={tw`flex-row items-center justify-between`}>
            <Text style={tw`text-white`}>Outstanding Payments</Text>

            <View style={tw`flex-row items-center`}>
              {/* Status dot */}
              <View
                // style={tw`w-2 h-2 rounded-full mr-2`}
                // Change color based on bills
                // Use inline style so we can override tw
                style={[
                  tw`w-2 h-2 rounded-full mr-2`,
                  {
                    backgroundColor:
                      dashboard?.outstanding_bills > 0 ? "#FF4D4D" : "#5FCE55",
                  },
                ]}
              />
              <Text
                style={{
                  color:
                    dashboard?.outstanding_bills > 0 ? "#FF4D4D" : "#5FCE55",
                }}
              >
                {dashboard?.outstanding_bills > 0
                  ? "Outstanding bills"
                  : "No outstanding bills"}
              </Text>
            </View>
          </View>

          {/* Amount */}
          <Text style={tw`text-white font-bold text-2xl mt-3`}>
            ₦{dashboard?.outstanding_bills || 0}.00
          </Text>

          {/* Actions */}
          <View style={tw`flex-row justify-between mt-4`}>
            <View style={tw`w-[48%]`}>
              <DynamicButton
                text="Pay Now"
                onPress={() => {
                  navigation.navigate("outstanding");
                }}
                isActive
                style={tw`py-2`}
              />
            </View>

            {/* Outline/transparent white button */}
            <TouchableOpacity
              activeOpacity={0.8}
              style={[
                tw`w-[48%] py-2 rounded-[30px] border border-white items-center justify-center`,
                { fontFamily: "Outfit" },
              ]}
              onPress={() => {
                navigation.navigate("paymentHistory");
              }}
            >
              <Text style={tw`text-white`}>View Breakdown</Text>
            </TouchableOpacity>
          </View>
        </ImageBackground>

        {/* Join/Pending */}
        <View style={tw`px-5 mt-4`}>
          {!inEstate ? (
            <DynamicButton
              text="Join an Estate"
              onPress={() => {
                navigation.navigate("JoinEstate");
              }}
              isActive
            />
          ) : pendingApproval ? (
            <View
              style={{
                borderRadius: 30,
                backgroundColor: "#FDA8031A", // 10% opacity
                paddingVertical: 12,
                alignItems: "center",
              }}
            >
              <View style={tw`flex-row items-center`}>
                <View
                  style={{
                    width: 8,
                    height: 8,
                    borderRadius: 8,
                    backgroundColor: "#FDA803",
                    marginRight: 8,
                  }}
                />
                <Text style={{ color: "#FDA803" }}>Pending Approval</Text>
              </View>
            </View>
          ) : null}
        </View>

        {/* Quick Actions */}
        <View style={tw`bg-white mx-5 mt-4 rounded-xl p-4`}>
          <Text style={tw`font-semibold`}>Quick Actions</Text>

          <View style={tw`flex-row mt-3`}>
            {/* Invite Guest */}
            <TouchableOpacity
              style={tw`flex-1 border border-[#E0E0E0] rounded-lg px-3 py-3 mr-2`}
              onPress={() => {}}
              activeOpacity={0.8}
            >
              <View style={tw`flex-row items-center`}>
                <Image
                  source={imagesAndIcons.inviteGuest}
                  style={tw`w-6 h-6 mr-2`}
                />
                <View>
                  <Text
                    style={[
                      tw`font-Satoshi-Bold`,
                      { fontFamily: "Satoshi-Regular" },
                    ]}
                  >
                    Invite Guest
                  </Text>
                  <Text
                    style={[
                      tw`text-xs text-gray-500`,
                      { fontSize: 10, fontFamily: "Satoshi-Regular" },
                    ]}
                  >
                    Generate access code
                  </Text>
                </View>
              </View>
            </TouchableOpacity>

            {/* Report Issues */}
            <TouchableOpacity
              style={tw`flex-1 border border-[#E0E0E0] rounded-lg px-3 py-3 ml-2`}
              onPress={() => {}}
              activeOpacity={0.8}
            >
              <View style={tw`flex-row items-center`}>
                <Image
                  source={imagesAndIcons.reportIssue}
                  style={tw`w-6 h-6 mr-2`}
                />
                <View>
                  <Text
                    style={[
                      tw`font-semibold`,
                      { fontFamily: "Satoshi-Regular" },
                    ]}
                  >
                    Report Issues
                  </Text>
                  <Text
                    style={[
                      tw`text-xs text-gray-500`,
                      { fontSize: 9, fontFamily: "Satoshi-Regular" },
                    ]}
                  >
                    Raise Service Tickets
                  </Text>
                </View>
              </View>
            </TouchableOpacity>
          </View>
        </View>

        {/* Recent News */}
        <View style={tw`bg-white mx-5 mt-4 rounded-xl`}>
          <Text style={tw`px-4 pt-4`}>Recent News</Text>
          <View style={tw`h-[1px] bg-[#E6E6E6] mt-3`} />

          {news.map((n) => {
            //@ts-ignore
            const badge = categoryBadge(n.title);
            return (
              <View key={n.id} style={tw`px-4 py-4 flex-row`}>
                {/* Round initial */}
                <View
                  style={[
                    tw`w-10 h-10 rounded-full items-center justify-center mr-3`,
                    { backgroundColor: badge.bg },
                  ]}
                >
                  <Text style={[tw`font-bold`, { color: badge.fg }]}>
                    {badge.letter}
                  </Text>
                </View>

                {/* Text block */}
                <View style={tw`flex-1`}>
                  <View style={tw`flex-row items-center`}>
                    <Text style={tw`font-semibold flex-shrink`}>{n.title}</Text>
                    <Text style={tw`text-xs text-[#979797] ml-2`}>
                      {n.timeAgo}
                    </Text>
                  </View>

                  <Text style={tw`text-[13px] text-[#979797] mt-1`}>
                    {n.body}
                  </Text>
                </View>
              </View>
            );
          })}
        </View>
      </SafeAreaView>
    </ScrollView>
  );
}
