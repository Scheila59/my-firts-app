import React, { useState } from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { AgeDisplay } from "./AgeDisplay";

export function AgeCounter() {
  // Déclaration du state avec le hook useState
  const [age, setAge] = useState(25);

  // Fonction pour incrémenter l'age
  function increaseAge() {
    setAge(age - 1);
  }

  return (
    <View style={styles.container}>
      <TouchableOpacity onPress={increaseAge} style={styles.button}>
        <Text style={styles.buttonText}>Réduire mon age 😁</Text>
      </TouchableOpacity>
      <AgeDisplay age={age} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    alignItems: "center",
  },
  button: {
    backgroundColor: "#c513e1ff",
    padding: 15,
    borderRadius: 8,
    marginBottom: 20,
  },
  buttonText: {
    color: "white",
    fontSize: 16,
    fontWeight: "bold",
  },
  ageText: {
    fontSize: 18,
    color: "#e934e99e",
  },
});
