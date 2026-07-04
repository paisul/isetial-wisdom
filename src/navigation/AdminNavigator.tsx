import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import AdminDashboardScreen from "@/screens/admin/AdminDashboardScreen";
import ManageUsersScreen from "@/screens/admin/ManageUsersScreen";
import ManageAidPointsScreen from "@/screens/admin/ManageAidPointsScreen";
import MapScreen from "@/screens/shared/MapScreen";
import ProfileScreen from "@/screens/shared/ProfileScreen";

const Tab = createBottomTabNavigator();

export default function AdminNavigator() {
  return (
    <Tab.Navigator screenOptions={{ headerShown: false }}>
      <Tab.Screen name="Dashboard" component={AdminDashboardScreen} />
      <Tab.Screen name="Peta" component={MapScreen} />
      <Tab.Screen name="TitikBantuan" component={ManageAidPointsScreen} options={{ title: "Titik Bantuan" }} />
      <Tab.Screen name="Pengguna" component={ManageUsersScreen} />
      <Tab.Screen name="Profil" component={ProfileScreen} />
    </Tab.Navigator>
  );
}
