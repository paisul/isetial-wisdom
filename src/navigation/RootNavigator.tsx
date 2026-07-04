import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { useAuth } from "@/context/AuthContext";
import LoginScreen from "@/screens/auth/LoginScreen";
import RegisterScreen from "@/screens/auth/RegisterScreen";
import AdminNavigator from "./AdminNavigator";
import SponsorNavigator from "./SponsorNavigator";
import RelawanNavigator from "./RelawanNavigator";

const Stack = createNativeStackNavigator();

function AuthStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Login" component={LoginScreen} />
      <Stack.Screen name="Register" component={RegisterScreen} />
    </Stack.Navigator>
  );
}

export default function RootNavigator() {
  const { user } = useAuth();

  return (
    <NavigationContainer>
      {!user && <AuthStack />}
      {user?.role === "admin" && <AdminNavigator />}
      {user?.role === "sponsor" && <SponsorNavigator />}
      {user?.role === "relawan" && <RelawanNavigator />}
    </NavigationContainer>
  );
}
