import React, { useEffect, useState } from "react";
import { View, Text, FlatList, StyleSheet, Pressable } from "react-native";
import { AidPoint } from "@/types";
import { listAidPoints } from "@/services/aidPointService";

export default function ManageAidPointsScreen({ navigation }: any) {
  const [points, setPoints] = useState<AidPoint[]>([]);

  useEffect(() => {
    listAidPoints()
      .then(setPoints)
      .catch(() => setPoints([]));
  }, []);

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Titik Bantuan</Text>
        <Pressable style={styles.addButton} onPress={() => navigation.navigate("AidPointForm")}>
          <Text style={styles.addButtonText}>+ Tambah</Text>
        </Pressable>
      </View>

      <FlatList
        data={points}
        keyExtractor={(item) => item.id}
        ListEmptyComponent={<Text style={styles.empty}>Belum ada titik bantuan terdaftar.</Text>}
        renderItem={({ item }) => (
          <View style={styles.row}>
            <View>
              <Text style={styles.name}>{item.name}</Text>
              <Text style={styles.desc}>{item.description}</Text>
            </View>
            <Text style={item.status === "aktif" ? styles.active : styles.inactive}>{item.status}</Text>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  header: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 16 },
  title: { fontSize: 22, fontWeight: "700" },
  addButton: { backgroundColor: "#0F766E", borderRadius: 8, paddingVertical: 8, paddingHorizontal: 12 },
  addButtonText: { color: "#fff", fontWeight: "600" },
  empty: { color: "#777", textAlign: "center", marginTop: 32 },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderColor: "#eee",
  },
  name: { fontWeight: "600" },
  desc: { color: "#555" },
  active: { color: "#0F766E", fontWeight: "600" },
  inactive: { color: "#9CA3AF", fontWeight: "600" },
});
