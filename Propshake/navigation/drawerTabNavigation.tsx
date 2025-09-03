import React from "react";
import {
  createDrawerNavigator,
  DrawerContentScrollView,
  DrawerItem,
} from "@react-navigation/drawer";
import { View, Text, Image } from "react-native";
import BottomTabs from "./bottomTabNavigation";
import { imagesAndIcons } from "../constants/imagesAndIcons";// adjust path
import MainStack from "./MainStack";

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
            
          </View>
        </View>

        {/* Drawer Items */}
        <DrawerItem
          label="Home"
          onPress={() => props.navigation.navigate("Validate")}
          icon={() => (
            <Image source={imagesAndIcons.House} style={{ width: 18, height: 18 }} />
          )}
        />
        <DrawerItem
          label="My Profile"
          onPress={() => props.navigation.navigate("Main", { screen: "profileView" })}
          icon={() => (
            <Image source={imagesAndIcons.User} style={{ width: 18, height: 18 }} />
          )}
        />
        <DrawerItem
          label="Bill Payments"
          onPress={() => props.navigation.navigate("Main", { screen: "billPayments" })}
          icon={() => (
            <Image source={imagesAndIcons.Receipt} style={{ width: 18, height: 18 }} />
          )}
        />
        <DrawerItem
          label="Service Hub"
          onPress={() => props.navigation.navigate("Main", { screen: "serviceHub" })}
          icon={() => (
            <Image source={imagesAndIcons.serviceHub} style={{ width: 18, height: 18 }} />
          )}
        />
        <DrawerItem
          label="Settings"
          onPress={() => props.navigation.navigate("Main", { screen: "settings" })}
          icon={() => (
            <Image source={imagesAndIcons.settings} style={{ width: 18, height: 18 }} />
          )}
        />
        <DrawerItem
          label="Log Out"
          onPress={() => console.log("logout")}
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
      <Drawer.Screen name="Main" component={MainStack} />
    </Drawer.Navigator>
  );
}
