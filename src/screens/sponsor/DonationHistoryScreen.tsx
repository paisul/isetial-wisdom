import React, { useEffect, useState } from "react";
import { View, Text, FlatList, StyleSheet } from "react-native";
import { Deposit } from "@/types";
import { listMyDeposits } from "@/services/donationService";

const STATUS_LABEL: Record<Deposit["status"], string> = {
  pending: "Menunggu Verifikasi",
  terverifikasi: "Terverifikasi",
  ditolak: "Ditolak",
};

export default function DonationHistoryScreen() {
  const [deposits, setDeposits] = useState<Deposit[]>([]);

  useEffect(() => {
    listMyDeposits()
      .then(setDeposits)
      .catch(() => setDeposits([]));
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Riwayat Donasi</Text>
      <FlatList
        data={deposits}
        keyExtractor={(item) => item.id}
        ListEmptyComponent={<Text style={styles.empty}>Belum ada riwayat donasi.</Text>}
        renderItem={({ item }) => (
          <View style={styles.row}>
            <Text style={styles.amount}>Rp {item.amount.toLocaleString("id-ID")}</Text>
            <Text style={styles.status}>{STATUS_LABEL[item.status]}</Text>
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
  amount: { fontWeight: "600" },
  status: { color: "#0F766E" },
});
