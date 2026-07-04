import React, { useEffect, useState } from "react";
import { View, Text, TextInput, Pressable, StyleSheet, ScrollView } from "react-native";
import { AidPoint } from "@/types";
import { listAidPoints } from "@/services/aidPointService";
import { recordDistribution } from "@/services/distributionService";

export default function InputBantuanScreen({ navigation }: any) {
  const [aidPoints, setAidPoints] = useState<AidPoint[]>([]);
  const [aidPointId, setAidPointId] = useState<string | null>(null);
  const [penerima, setPenerima] = useState("");
  const [jumlahBantuan, setJumlahBantuan] = useState("");
  const [catatan, setCatatan] = useState("");
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    listAidPoints()
      .then((points) => {
        setAidPoints(points);
        if (points.length > 0) setAidPointId(points[0].id);
      })
      .catch(() => setAidPoints([]));
  }, []);

  async function handleSubmit() {
    if (!aidPointId || !penerima || !jumlahBantuan) {
      setError("Lengkapi semua data terlebih dahulu.");
      return;
    }
    setError(null);
    try {
      await recordDistribution({
        aidPointId,
        relawanId: "me",
        penerima,
        jumlahBantuan: Number(jumlahBantuan),
        catatan: catatan || undefined,
      });
      navigation.navigate("SalurBantuan");
    } catch (e) {
      setError("Gagal menyimpan data bantuan.");
    }
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Input Data Bantuan</Text>

      <Text style={styles.label}>Titik Bantuan</Text>
      <View style={styles.chipRow}>
        {aidPoints.map((point) => (
          <Pressable
            key={point.id}
            style={[styles.chip, aidPointId === point.id && styles.chipActive]}
            onPress={() => setAidPointId(point.id)}
          >
            <Text style={aidPointId === point.id ? styles.chipTextActive : styles.chipText}>{point.name}</Text>
          </Pressable>
        ))}
      </View>

      <Text style={styles.label}>Nama Penerima</Text>
      <TextInput style={styles.input} value={penerima} onChangeText={setPenerima} placeholder="Nama penerima bantuan" />

      <Text style={styles.label}>Jumlah Bantuan</Text>
      <TextInput
        style={styles.input}
        value={jumlahBantuan}
        onChangeText={setJumlahBantuan}
        keyboardType="numeric"
        placeholder="Contoh: 1 paket sembako"
      />

      <Text style={styles.label}>Catatan (opsional)</Text>
      <TextInput style={styles.input} value={catatan} onChangeText={setCatatan} multiline />

      {error && <Text style={styles.error}>{error}</Text>}

      <Pressable style={styles.button} onPress={handleSubmit}>
        <Text style={styles.buttonText}>Simpan</Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 24 },
  title: { fontSize: 22, fontWeight: "700", marginBottom: 24 },
  label: { color: "#333", marginBottom: 8 },
  chipRow: { flexDirection: "row", flexWrap: "wrap", gap: 8, marginBottom: 16 },
  chip: { borderWidth: 1, borderColor: "#0F766E", borderRadius: 20, paddingVertical: 6, paddingHorizontal: 12 },
  chipActive: { backgroundColor: "#0F766E" },
  chipText: { color: "#0F766E" },
  chipTextActive: { color: "#fff" },
  input: { borderWidth: 1, borderColor: "#ccc", borderRadius: 8, padding: 12, marginBottom: 16 },
  button: { backgroundColor: "#0F766E", borderRadius: 8, padding: 16, alignItems: "center" },
  buttonText: { color: "#fff", fontWeight: "700" },
  error: { color: "#DC2626", marginBottom: 12 },
});
