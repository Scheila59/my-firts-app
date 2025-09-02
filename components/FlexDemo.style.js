import { StyleSheet } from "react-native";
export const s = StyleSheet.create({
  container: {
    flex: 1,
    // flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
  },
  centerSquare: {
    height: 100,
    width: 100,
    backgroundColor: "pink",
  },
  topZone: {
    flex: 1,
    backgroundColor: "red",
  },
  middleZone: {
    flex: 1,
    backgroundColor: "green",
  },
  bottomZone: {
    flex: 1,
    backgroundColor: "blue",
  },
});
