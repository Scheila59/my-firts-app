import React from "react";
import { Platform, StyleSheet, Text, View } from "react-native";

export function PlatformDetector() {
  return (
    <View style={styles.container}>
      {Platform.OS === "ios" ? (
        <Text style={styles.iosText}>
          Bienvenue sur cette cochonerie de iOS
        </Text>
      ) : (
        <Text style={styles.androidText}>Bienvenue sur Android</Text>
      )}

      <Text style={styles.infoText}>Plateforme détectée : {Platform.OS}</Text>
      <Text style={styles.versionText}>Version : {Platform.Version}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    alignItems: "center",
  },
  iosText: {
    fontSize: 24,
    color: "#f02929ff",
    fontWeight: "bold",
    marginBottom: 10,
  },
  androidText: {
    fontSize: 24,
    color: "#c98ec3ff",
    fontWeight: "bold",
    marginBottom: 10,
  },
  infoText: {
    fontSize: 16,
    color: "#666",
    marginTop: 10,
  },
  versionText: {
    fontSize: 14,
    color: "#999",
    marginTop: 5,
  },
});
