import React, { useEffect, useState } from "react";
import { View, Text, FlatList, StyleSheet, Pressable } from "react-native";
import { Distribution } from "@/types";
import { listDistributions, markDistributed } from "@/services/distributionService";

export default function SalurBantuanScreen() {
  const [items, setItems] = useState<Distribution[]>([]);

  function reload() {
    listDistributions()
      .then(setItems)
      .catch(() => setItems([]));
  }

  useEffect(reload, []);

  async function handleMark(id: string) {
    await markDistributed(id);
    reload();
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Salurkan Bantuan</Text>
      <FlatList
        data={items}
        keyExtractor={(item) => item.id}
        ListEmptyComponent={<Text style={styles.empty}>Tidak ada bantuan yang dijadwalkan.</Text>}
        renderItem={({ item }) => (
          <View style={styles.row}>
            <View style={styles.info}>
              <Text style={styles.name}>{item.penerima}</Text>
              <Text style={styles.detail}>{item.jumlahBantuan} unit bantuan</Text>
            </View>
            {item.status === "dijadwalkan" ? (
              <Pressable style={styles.markButton} onPress={() => handleMark(item.id)}>
                <Text style={styles.markButtonText}>Tandai Tersalur</Text>
              </Pressable>
            ) : (
              <Text style={styles.done}>Tersalur</Text>
            )}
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
    alignItems: "center",
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderColor: "#eee",
  },
  info: { flex: 1 },
  name: { fontWeight: "600" },
  detail: { color: "#555" },
  markButton: { backgroundColor: "#0F766E", borderRadius: 8, paddingVertical: 8, paddingHorizontal: 12 },
  markButtonText: { color: "#fff", fontWeight: "600" },
  done: { color: "#0F766E", fontWeight: "600" },
});
