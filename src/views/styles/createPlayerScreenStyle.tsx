import { StyleSheet } from "react-native";

export const createPlayerScreenStyle = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#121214",
  },

  scrollViewContainer: {
    gap: 20,
  },

  screenTitleContainer: {
    width: "100%",
    justifyContent: "center",
    alignItems: "center",
  },

  screenTitle: {
    color: "#ffb703",
    fontSize: 24,
    fontWeight: "bold",
  },

  fighterNameContainer: {
    gap: 8,
  },

  fighterName: {
    color: "#a0a0a0",
    fontSize: 16,
    fontWeight: "bold",
  },

  fighterNameInput: {
    paddingLeft: 8,
    color: "#a0a0a0",
    fontSize: 16,
    fontWeight: "bold",
    width: "100%",
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "#33333d",
    borderRadius: 8,
  },

  genderContainer: {
    gap: 8,
  },

  genderTitle: {
    color: "#a0a0a0",
    fontWeight: "bold",
    fontSize: 16,
  },

  genderOptionsContainer: {
    flexDirection: "row",
    gap: 12,
  },

  genderChip: {
    flex: 1,
    paddingVertical: 12,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 8,
    backgroundColor: "#1e1e24",
    borderWidth: 1,
    borderColor: "#33333d",
  },

  genderChipSelected: {
    backgroundColor: "#ffb703",
    borderColor: "#ffb703",
  },

  genderChipText: {
    color: "#a0a0a0",
    fontSize: 14,
    fontWeight: "bold",
  },

  genderChipTextSelected: {
    color: "#000000",
  },

  classListContainer: {
    flexDirection: "row",
    gap: 10,
    marginVertical: 16,
  },

  classTitle: {
    color: "#a0a0a0",
    fontWeight: "bold",
  },

  classChip: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 20,
    backgroundColor: "#1e1e24",
    borderWidth: 1,
    borderColor: "#33333d",
  },

  classChipSelected: {
    backgroundColor: "#ffb703",
    borderColor: "#ffb703",
  },

  classChipText: {
    color: "#a0a0a0",
    fontSize: 14,
    fontWeight: "bold",
  },

  classChipTextSelected: {
    color: "#000000",
  },

  classInformationsContainer: {
    backgroundColor: "#1e1e24",
    borderWidth: 1,
    borderColor: "#33333d",
    borderRadius: 12,
    padding: 16,
    marginTop: 12,
    gap: 12,
  },

  className: {
    color: "#ffb703",
    fontSize: 18,
    fontWeight: "bold",
    borderBottomWidth: 1,
    borderBottomColor: "#33333d",
    paddingBottom: 8,
    textTransform: "uppercase",
  },

  classSection: {
    gap: 4,
  },

  classSectionLabel: {
    color: "#a0a0a0",
    fontSize: 12,
    fontWeight: "bold",
    textTransform: "uppercase",
  },

  advantagesLabel: {
    color: "#4caf50",
  },

  disadvantagesLabel: {
    color: "#f44336",
  },

  classDescription: {
    color: "#cccccc",
    fontSize: 14,
    lineHeight: 20,
  },

  classAdvantages: {
    color: "#e0e0e0",
    fontSize: 14,
    lineHeight: 20,
  },

  classDisadvantages: {
    color: "#e0e0e0",
    fontSize: 14,
    lineHeight: 20,
  },

  confirmButtonSection: {
    width: "100%",
    alignItems: "center",
    justifyContent: "center",
  },

  confirmButton: {
    backgroundColor: "#ffb703",
    width: "40%",
    height: 48,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 8,
  },

  confirmTextButton: {
    fontWeight: "bold",
    flex: 1,
    paddingVertical: 12,
  },
});
