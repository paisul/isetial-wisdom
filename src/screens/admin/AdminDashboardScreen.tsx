import React from "react";
import { View, Text, StyleSheet, ScrollView } from "react-native";

const STATS = [
  { label: "Total Titik Bantuan", value: "-" },
  { label: "Total Dana Tersalur", value: "-" },
  { label: "Sponsor Aktif", value: "-" },
  { label: "Relawan Aktif", value: "-" },
];

export default function AdminDashboardScreen() {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Dashboard Admin</Text>
      <View style={styles.grid}>
        {STATS.map((stat) => (
          <View key={stat.label} style={styles.card}>
            <Text style={styles.value}>{stat.value}</Text>
            <Text style={styles.label}>{stat.label}</Text>
          </View>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16 },
  title: { fontSize: 22, fontWeight: "700", marginBottom: 16 },
  grid: { flexDirection: "row", flexWrap: "wrap", gap: 12 },
  card: {
    width: "47%",
    backgroundColor: "#F0FDFA",
    borderRadius: 12,
    padding: 16,
  },
  value: { fontSize: 24, fontWeight: "700", color: "#0F766E" },
  label: { color: "#555", marginTop: 4 },
});
