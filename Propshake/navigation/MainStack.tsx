// navigation/MainStack.tsx
import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import BottomTabs from "./bottomTabNavigation";
import JoinEstateScreen from "../screens/joinEstate";
import OutstandingBillsScreen from "../screens/payNow";
import PaymentHistoryScreen from "../screens/paymentHistory";
import Guests from "../screens/guests";
import AccessCodeScreen from "../screens/accessCodeScreen";
import UtilitiesScreen from "../screens/utilities";
import PaymentDetailsScreen from "../screens/utilities/paymentDetails";
import BillPayments from "../screens/billsPayment";
import MakePayment from "../screens/billsPayment/makePayment";
import ElectricityBillForm from "../screens/billsPayment/electricityPayment";
import NormalBillsForm from "../screens/billsPayment/normalBills";
import ProceedPage from "../screens/billsPayment/proceedPage";
import SettingsScreen from "../screens/settings";
import NotificationsScreen from "../screens/settings/notifications";
import ServiceHubHome from "../screens/serviceHub";
import CreateTicketScreen from "../screens/serviceHub/createTicket";
import TicketSubmitted from "../screens/serviceHub/ticketSubmitted";
import TicketDetailsScreen from "../screens/serviceHub/ticketDetails";
import ProfileViewScreen from "../screens/myProfile";
import UpdateProfileScreen from "../screens/myProfile/editProfile";
import HomeCircle from "../screens/myProfile/homeCircle";
import AddMemberScreen from "../screens/myProfile/addMember";
import { MemberProfile } from "../screens/myProfile/profileDetails";

export type MainStackParamList = {
  MainTabs: undefined;
  JoinEstate: undefined;
  outstanding: undefined;
  paymentHistory: undefined;
  guests: undefined;
  accessCode: undefined;
  utilitiesScreen: undefined;
  paymentDetails: undefined;
  billPayments: undefined;
  makePayment: undefined;
  electricityBill: undefined;
  normalBill: undefined;
  proceedPage: undefined;
  settings: undefined;
  Notifications: undefined;
  serviceHub: undefined;
  createTicket: undefined;
  ticketSubmitted: undefined;
  ticketDetails: undefined;
  profileView: undefined;
  updateProfile: undefined;
  homeCircle: undefined;
  addMember: undefined;
  memberProfile: undefined;
};

const Stack = createNativeStackNavigator<MainStackParamList>();

export default function MainStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="MainTabs" component={BottomTabs} />
      <Stack.Screen name="JoinEstate" component={JoinEstateScreen} />
      <Stack.Screen name="outstanding" component={OutstandingBillsScreen} />
      <Stack.Screen name="paymentHistory" component={PaymentHistoryScreen} />
      <Stack.Screen name="guests" component={Guests} />
      <Stack.Screen name="accessCode" component={AccessCodeScreen} />
      <Stack.Screen name="utilitiesScreen" component={UtilitiesScreen} />
      <Stack.Screen name="paymentDetails" component={PaymentDetailsScreen} />
      <Stack.Screen name="billPayments" component={BillPayments} />
      <Stack.Screen name="makePayment" component={MakePayment} />
      <Stack.Screen name="electricityBill" component={ElectricityBillForm} />
      <Stack.Screen name="normalBill" component={NormalBillsForm} />
      <Stack.Screen name="proceedPage" component={ProceedPage} />
      <Stack.Screen name="settings" component={SettingsScreen} />
      <Stack.Screen name="Notifications" component={NotificationsScreen} />
      <Stack.Screen name="serviceHub" component={ServiceHubHome} />
      <Stack.Screen name="createTicket" component={CreateTicketScreen} />
      <Stack.Screen name="ticketSubmitted" component={TicketSubmitted} />
      <Stack.Screen name="ticketDetails" component={TicketDetailsScreen} />
      <Stack.Screen name="profileView" component={ProfileViewScreen} />
      <Stack.Screen name="updateProfile" component={UpdateProfileScreen} />
      <Stack.Screen name="homeCircle" component={HomeCircle} />
      <Stack.Screen name="addMember" component={AddMemberScreen} />
      <Stack.Screen name="memberProfile" component={MemberProfile} />
    </Stack.Navigator>
  );
}
