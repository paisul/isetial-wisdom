import React from "react";
import { Callout, Marker } from "react-native-maps";
import { View, Text, StyleSheet } from "react-native";
import { AidPoint } from "@/types";

export default function AidPointMarker({ point }: { point: AidPoint }) {
  return (
    <Marker
      coordinate={{ latitude: point.latitude, longitude: point.longitude }}
      pinColor={point.status === "aktif" ? "#0F766E" : "#9CA3AF"}
    >
      <Callout>
        <View style={styles.callout}>
          <Text style={styles.name}>{point.name}</Text>
          <Text style={styles.desc}>{point.description}</Text>
          <Text style={styles.stok}>Stok bantuan: {point.stokBantuan}</Text>
        </View>
      </Callout>
    </Marker>
  );
}

const styles = StyleSheet.create({
  callout: { maxWidth: 220 },
  name: { fontWeight: "700", marginBottom: 4 },
  desc: { color: "#444", marginBottom: 4 },
  stok: { color: "#0F766E", fontWeight: "600" },
});
