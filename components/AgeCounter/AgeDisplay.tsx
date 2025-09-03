import React from "react";
import { StyleSheet, Text } from "react-native";
interface AgeDisplayProps {
  age: number;
}
export function AgeDisplay({ age }: AgeDisplayProps) {
  return (
    <Text style={styles.ageText}>
      J&apos;ai {age} ans et je suis super jeune !!!
    </Text>
  );
}
const styles = StyleSheet.create({
  ageText: {
    fontSize: 18,
    color: "#dfb5ddff",
    textAlign: "center",
  },
});
