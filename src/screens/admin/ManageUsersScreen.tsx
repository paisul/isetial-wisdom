import React from "react";
import { View, Text, FlatList, StyleSheet } from "react-native";
import { ROLE_LABEL } from "@/constants/roles";
import { User } from "@/types";

// TODO: ganti dengan data dari GET /users setelah backend tersedia.
const MOCK_USERS: User[] = [];

export default function ManageUsersScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Kelola Pengguna</Text>
      <FlatList
        data={MOCK_USERS}
        keyExtractor={(item) => item.id}
        ListEmptyComponent={<Text style={styles.empty}>Belum ada data pengguna.</Text>}
        renderItem={({ item }) => (
          <View style={styles.row}>
            <Text style={styles.name}>{item.name}</Text>
            <Text style={styles.role}>{ROLE_LABEL[item.role]}</Text>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  title: { fontSize: 22, fontWeight: "700", marginBottom: 16 },
  empty: { color: "#777", textAlign: "center", marginTop: 32 },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderColor: "#eee",
  },
  name: { fontWeight: "600" },
  role: { color: "#0F766E" },
});
