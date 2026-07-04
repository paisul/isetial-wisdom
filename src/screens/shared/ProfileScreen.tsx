import React from "react";
import { View, Text, Pressable, StyleSheet } from "react-native";
import { useAuth } from "@/context/AuthContext";
import { ROLE_LABEL } from "@/constants/roles";

export default function ProfileScreen() {
  const { user, logout } = useAuth();

  return (
    <View style={styles.container}>
      <Text style={styles.name}>{user?.name}</Text>
      <Text style={styles.email}>{user?.email}</Text>
      <Text style={styles.role}>{user ? ROLE_LABEL[user.role] : ""}</Text>

      <Pressable style={styles.button} onPress={logout}>
        <Text style={styles.buttonText}>Keluar</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 24, alignItems: "center", justifyContent: "center" },
  name: { fontSize: 20, fontWeight: "700" },
  email: { color: "#555", marginBottom: 4 },
  role: { color: "#0F766E", fontWeight: "600", marginBottom: 24 },
  button: { backgroundColor: "#DC2626", borderRadius: 8, padding: 12, paddingHorizontal: 24 },
  buttonText: { color: "#fff", fontWeight: "600" },
});
