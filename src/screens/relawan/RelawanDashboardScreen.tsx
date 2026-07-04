import React from "react";
import { View, Text, StyleSheet, Pressable } from "react-native";

export default function RelawanDashboardScreen({ navigation }: any) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Selamat datang, Relawan</Text>
      <Text style={styles.subtitle}>Catat dan salurkan bantuan ke penerima di lapangan.</Text>

      <Pressable style={styles.primaryButton} onPress={() => navigation.navigate("InputBantuan")}>
        <Text style={styles.primaryButtonText}>Input Data Bantuan</Text>
      </Pressable>

      <Pressable style={styles.secondaryButton} onPress={() => navigation.navigate("SalurBantuan")}>
        <Text style={styles.secondaryButtonText}>Salurkan Bantuan</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 24, justifyContent: "center" },
  title: { fontSize: 22, fontWeight: "700", marginBottom: 8 },
  subtitle: { color: "#555", marginBottom: 32 },
  primaryButton: { backgroundColor: "#0F766E", borderRadius: 8, padding: 16, alignItems: "center", marginBottom: 12 },
  primaryButtonText: { color: "#fff", fontWeight: "700", fontSize: 16 },
  secondaryButton: { borderWidth: 1, borderColor: "#0F766E", borderRadius: 8, padding: 16, alignItems: "center" },
  secondaryButtonText: { color: "#0F766E", fontWeight: "600" },
});
