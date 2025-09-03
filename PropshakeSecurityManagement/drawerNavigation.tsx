import React from "react";
import {
  createDrawerNavigator,
  DrawerContentScrollView,
  DrawerItem,
} from "@react-navigation/drawer";
import { View, Text, Image } from "react-native";
import BottomTabs from "./bottomTab";
import { imagesAndIcons } from "./constants/imagesAndIcons"; // adjust path

const Drawer = createDrawerNavigator();

function CustomDrawerContent(props: any) {
  return (
    <DrawerContentScrollView
      {...props}
      contentContainerStyle={{ flex: 1 }}
    >
      <View style={{ flex: 1, padding: 20 }}>
        {/* Header */}
        <View style={{ flexDirection: "row", alignItems: "center", marginBottom: 20 }}>
          <Image
            source={imagesAndIcons.logos}
            style={{ width: 40, height: 40, resizeMode: "contain", marginRight: 8 }}
          />
          <View>
            <Text style={{ fontSize: 16, fontWeight: "bold", color: "#0E225A" }}>
              PropShake
            </Text>
            <Text style={{ fontSize: 10, color: "#0E225A", fontWeight: "500" }}>
              Security Management
            </Text>
          </View>
        </View>

        {/* Drawer Items */}
        <DrawerItem
          label="Home"
          onPress={() => props.navigation.navigate("MainTabs")}
          icon={() => (
            <Image source={imagesAndIcons.House} style={{ width: 18, height: 18 }} />
          )}
        />
        <DrawerItem
          label="My Profile"
          onPress={() => props.navigation.navigate("ProfileUpdate")}
          icon={() => (
            <Image source={imagesAndIcons.User} style={{ width: 18, height: 18 }} />
          )}
        />
        <DrawerItem
          label="Change Pin"
          onPress={() => props.navigation.navigate("ChangePin")}
          icon={() => (
            <Image source={imagesAndIcons.keyOutline} style={{ width: 18, height: 18 }} />
          )}
        />
        <DrawerItem
          label="Log Out"
          onPress={() => props.navigation.navigate("Login")}
          icon={() => (
            <Image source={imagesAndIcons.logout} style={{ width: 18, height: 18 }} />
          )}
        />
      </View>

      {/* Footer always at bottom */}
      <View style={{ padding: 20, borderTopWidth: 1, borderColor: "#eee" }}>
        <Text style={{ fontSize: 11, color: "#999" }}>Version 1.0.0</Text>
        <Text style={{ fontSize: 11, color: "#999" }}>Powered by PropShake</Text>
      </View>
    </DrawerContentScrollView>
  );
}

export default function DrawerNavigator() {
  return (
    <Drawer.Navigator
      drawerContent={(props) => <CustomDrawerContent {...props} />}
      screenOptions={{
        headerShown: false,
        drawerStyle: { width: 250 }, // reduced width
      }}
    >
      {/* Wrap your bottom tabs inside the drawer */}
      <Drawer.Screen name="MainTabs" component={BottomTabs} />
    </Drawer.Navigator>
  );
}
