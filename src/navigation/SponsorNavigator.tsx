import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import SponsorDashboardScreen from "@/screens/sponsor/SponsorDashboardScreen";
import DepositScreen from "@/screens/sponsor/DepositScreen";
import DonationHistoryScreen from "@/screens/sponsor/DonationHistoryScreen";
import MapScreen from "@/screens/shared/MapScreen";
import ProfileScreen from "@/screens/shared/ProfileScreen";

const Tab = createBottomTabNavigator();

export default function SponsorNavigator() {
  return (
    <Tab.Navigator screenOptions={{ headerShown: false }}>
      <Tab.Screen name="Dashboard" component={SponsorDashboardScreen} />
      <Tab.Screen name="Deposit" component={DepositScreen} />
      <Tab.Screen name="DonationHistory" component={DonationHistoryScreen} options={{ title: "Riwayat" }} />
      <Tab.Screen name="Peta" component={MapScreen} />
      <Tab.Screen name="Profil" component={ProfileScreen} />
    </Tab.Navigator>
  );
}
