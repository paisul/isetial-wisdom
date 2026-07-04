import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import RelawanDashboardScreen from "@/screens/relawan/RelawanDashboardScreen";
import InputBantuanScreen from "@/screens/relawan/InputBantuanScreen";
import SalurBantuanScreen from "@/screens/relawan/SalurBantuanScreen";
import MapScreen from "@/screens/shared/MapScreen";
import ProfileScreen from "@/screens/shared/ProfileScreen";

const Tab = createBottomTabNavigator();

export default function RelawanNavigator() {
  return (
    <Tab.Navigator screenOptions={{ headerShown: false }}>
      <Tab.Screen name="Dashboard" component={RelawanDashboardScreen} />
      <Tab.Screen name="InputBantuan" component={InputBantuanScreen} options={{ title: "Input Bantuan" }} />
      <Tab.Screen name="SalurBantuan" component={SalurBantuanScreen} options={{ title: "Salur Bantuan" }} />
      <Tab.Screen name="Peta" component={MapScreen} />
      <Tab.Screen name="Profil" component={ProfileScreen} />
    </Tab.Navigator>
  );
}
