import React, { useState } from "react";
import { View, Text, TextInput, Pressable, StyleSheet } from "react-native";
import { register } from "@/services/authService";
import { Role } from "@/types";

const ROLES: Role[] = ["sponsor", "relawan"];

export default function RegisterScreen({ navigation }: any) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState<Role>("relawan");
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit() {
    setError(null);
    try {
      await register({ name, email, password, role });
      navigation.navigate("Login");
    } catch (e) {
      setError("Pendaftaran gagal, coba lagi.");
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Daftar Akun</Text>

      <TextInput style={styles.input} placeholder="Nama lengkap" value={name} onChangeText={setName} />
      <TextInput
        style={styles.input}
        placeholder="Email"
        autoCapitalize="none"
        keyboardType="email-address"
        value={email}
        onChangeText={setEmail}
      />
      <TextInput style={styles.input} placeholder="Kata sandi" secureTextEntry value={password} onChangeText={setPassword} />

      <Text style={styles.label}>Daftar sebagai:</Text>
      <View style={styles.roleRow}>
        {ROLES.map((r) => (
          <Pressable
            key={r}
            style={[styles.roleChip, role === r && styles.roleChipActive]}
            onPress={() => setRole(r)}
          >
            <Text style={role === r ? styles.roleTextActive : styles.roleText}>
              {r === "sponsor" ? "Sponsor" : "Relawan"}
            </Text>
          </Pressable>
        ))}
      </View>

      {error && <Text style={styles.error}>{error}</Text>}

      <Pressable style={styles.button} onPress={handleSubmit}>
        <Text style={styles.buttonText}>Daftar</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", padding: 24, backgroundColor: "#fff" },
  title: { fontSize: 24, fontWeight: "700", color: "#0F766E", marginBottom: 24, textAlign: "center" },
  input: { borderWidth: 1, borderColor: "#ccc", borderRadius: 8, padding: 12, marginBottom: 12 },
  label: { marginBottom: 8, color: "#333" },
  roleRow: { flexDirection: "row", gap: 8, marginBottom: 16 },
  roleChip: { borderWidth: 1, borderColor: "#0F766E", borderRadius: 20, paddingVertical: 8, paddingHorizontal: 16 },
  roleChipActive: { backgroundColor: "#0F766E" },
  roleText: { color: "#0F766E" },
  roleTextActive: { color: "#fff" },
  button: { backgroundColor: "#0F766E", borderRadius: 8, padding: 14, alignItems: "center" },
  buttonText: { color: "#fff", fontWeight: "600" },
  error: { color: "#DC2626", marginBottom: 8 },
});
