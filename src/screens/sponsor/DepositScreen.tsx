import React, { useState } from "react";
import { View, Text, TextInput, Pressable, StyleSheet } from "react-native";
import { Deposit } from "@/types";
import { createDeposit } from "@/services/donationService";

const METHODS: Deposit["method"][] = ["transfer_bank", "e_wallet", "tunai"];
const METHOD_LABEL: Record<Deposit["method"], string> = {
  transfer_bank: "Transfer Bank",
  e_wallet: "E-Wallet",
  tunai: "Tunai",
};

export default function DepositScreen({ navigation }: any) {
  const [amount, setAmount] = useState("");
  const [method, setMethod] = useState<Deposit["method"]>("transfer_bank");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit() {
    const parsedAmount = Number(amount.replace(/[^0-9]/g, ""));
    if (!parsedAmount) {
      setError("Masukkan jumlah dana yang valid.");
      return;
    }
    setSubmitting(true);
    setError(null);
    try {
      await createDeposit({ amount: parsedAmount, method });
      navigation.navigate("DonationHistory");
    } catch (e) {
      setError("Gagal mengirim deposit, coba lagi.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Deposit Dana</Text>

      <Text style={styles.label}>Jumlah (Rp)</Text>
      <TextInput
        style={styles.input}
        placeholder="500000"
        keyboardType="numeric"
        value={amount}
        onChangeText={setAmount}
      />

      <Text style={styles.label}>Metode</Text>
      <View style={styles.methodRow}>
        {METHODS.map((m) => (
          <Pressable
            key={m}
            style={[styles.methodChip, method === m && styles.methodChipActive]}
            onPress={() => setMethod(m)}
          >
            <Text style={method === m ? styles.methodTextActive : styles.methodText}>{METHOD_LABEL[m]}</Text>
          </Pressable>
        ))}
      </View>

      {error && <Text style={styles.error}>{error}</Text>}

      <Pressable style={styles.button} onPress={handleSubmit} disabled={submitting}>
        <Text style={styles.buttonText}>{submitting ? "Mengirim..." : "Kirim Deposit"}</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 24 },
  title: { fontSize: 22, fontWeight: "700", marginBottom: 24 },
  label: { color: "#333", marginBottom: 8 },
  input: { borderWidth: 1, borderColor: "#ccc", borderRadius: 8, padding: 12, marginBottom: 16 },
  methodRow: { flexDirection: "row", gap: 8, marginBottom: 24, flexWrap: "wrap" },
  methodChip: { borderWidth: 1, borderColor: "#0F766E", borderRadius: 20, paddingVertical: 8, paddingHorizontal: 14 },
  methodChipActive: { backgroundColor: "#0F766E" },
  methodText: { color: "#0F766E" },
  methodTextActive: { color: "#fff" },
  button: { backgroundColor: "#0F766E", borderRadius: 8, padding: 16, alignItems: "center" },
  buttonText: { color: "#fff", fontWeight: "700" },
  error: { color: "#DC2626", marginBottom: 12 },
});
