import React, { useEffect, useState } from "react";
import { View, StyleSheet, ActivityIndicator, Text } from "react-native";
import MapView from "react-native-maps";
import { AidPoint } from "@/types";
import { listAidPoints } from "@/services/aidPointService";
import AidPointMarker from "@/components/AidPointMarker";

const JAKARTA_REGION = {
  latitude: -6.2088,
  longitude: 106.8456,
  latitudeDelta: 0.1,
  longitudeDelta: 0.1,
};

export default function MapScreen() {
  const [points, setPoints] = useState<AidPoint[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    listAidPoints()
      .then(setPoints)
      .catch(() => setPoints([]))
      .finally(() => setLoading(false));
  }, []);

  return (
    <View style={styles.container}>
      <MapView style={StyleSheet.absoluteFillObject} initialRegion={JAKARTA_REGION}>
        {points.map((point) => (
          <AidPointMarker key={point.id} point={point} />
        ))}
      </MapView>
      {loading && (
        <View style={styles.loadingOverlay}>
          <ActivityIndicator color="#0F766E" />
          <Text style={styles.loadingText}>Memuat titik bantuan...</Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  loadingOverlay: { position: "absolute", top: 16, left: 16, flexDirection: "row", alignItems: "center", gap: 8 },
  loadingText: { color: "#0F766E" },
});
