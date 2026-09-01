import { StyleSheet } from "react-native";

export const rouletteStyle = StyleSheet.create({
  container: {
    alignItems: "center",
    justifyContent: "center",
    gap: 24,
  },
  pointer: {
    position: "absolute",
    top: -12,
    zIndex: 10,
    width: 0,
    height: 0,
    borderLeftWidth: 12,
    borderLeftColor: "transparent",
    borderRightWidth: 12,
    borderRightColor: "transparent",
    borderTopWidth: 20,
    borderTopColor: "#ffb703",
  },
  button: {
    backgroundColor: "#ffb703",
    paddingVertical: 14,
    paddingHorizontal: 40,
    borderRadius: 8,
    marginTop: 10,
  },
  buttonDisabled: {
    backgroundColor: "#55555d",
  },
  buttonText: {
    color: "#000000",
    fontSize: 16,
    fontWeight: "bold",
  },
  resultContainer: {
    alignItems: "center",
    gap: 4,
  },
  resultLabel: {
    color: "#a0a0a0",
    fontSize: 14,
  },
  resultText: {
    color: "#ffb703",
    fontSize: 18,
    fontWeight: "bold",
  },
});
