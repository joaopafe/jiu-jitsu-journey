import { StyleSheet } from "react-native";

export const specializationStyle = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#121214",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: 40,
    paddingHorizontal: 20,
  },
  header: {
    alignItems: "center",
    gap: 8,
  },
  title: {
    color: "#ffb703",
    fontSize: 20,
    fontWeight: "bold",
    letterSpacing: 1,
    textAlign: "center",
  },
  subtitle: {
    color: "#a0a0a0",
    fontSize: 13,
    textAlign: "center",
  },
});
