import { useState } from "react";
import {
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { createPlayerScreenStyle } from "./styles/createPlayerScreenStyle";

import { FIGHTER_CLASSES } from "../models/FighterClass";

export default function CreatePlayerScreen({ navigation }: any) {
  const [name, setName] = useState("");
  const [gender, setGender] = useState("M");
  const [selectedClassId, setSelectedClassId] = useState(1);

  const selectedClass = FIGHTER_CLASSES.find((c) => {
    return c.id === selectedClassId;
  });

  return (
    <SafeAreaView style={createPlayerScreenStyle.container}>
      <ScrollView
        contentContainerStyle={createPlayerScreenStyle.scrollViewContainer}
      >
        <View style={createPlayerScreenStyle.screenTitleContainer}>
          <Text style={createPlayerScreenStyle.screenTitle}>
            CRIE SEU LUTADOR
          </Text>
        </View>

        <View style={createPlayerScreenStyle.fighterNameContainer}>
          <Text style={createPlayerScreenStyle.fighterName}>
            NOME DO LUTADOR
          </Text>
          <TextInput
            style={createPlayerScreenStyle.fighterNameInput}
            placeholder="Ex.: Zé Casca-Grossa"
            placeholderTextColor="#666"
            value={name}
            onChangeText={setName}
          ></TextInput>
        </View>

        <View style={createPlayerScreenStyle.genderContainer}>
          <Text style={createPlayerScreenStyle.genderTitle}>SEXO</Text>

          <View style={createPlayerScreenStyle.genderOptionsContainer}>
            <TouchableOpacity
              style={[
                createPlayerScreenStyle.genderChip,
                gender === "M" && createPlayerScreenStyle.genderChipSelected,
              ]}
              onPress={() => setGender("M")}
            >
              <Text
                style={[
                  createPlayerScreenStyle.genderChipText,
                  gender === "M" &&
                    createPlayerScreenStyle.genderChipTextSelected,
                ]}
              >
                MASCULINO
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[
                createPlayerScreenStyle.genderChip,
                gender === "F" && createPlayerScreenStyle.genderChipSelected,
              ]}
              onPress={() => setGender("F")}
            >
              <Text
                style={[
                  createPlayerScreenStyle.genderChipText,
                  gender === "F" &&
                    createPlayerScreenStyle.genderChipTextSelected,
                ]}
              >
                FEMININO
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        <View>
          <Text style={createPlayerScreenStyle.classTitle}>
            CLASSE DE COMBATE
          </Text>

          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            <View style={createPlayerScreenStyle.classListContainer}>
              {FIGHTER_CLASSES.map((item) => {
                const isSelected = item.id === selectedClassId;

                return (
                  <TouchableOpacity
                    key={item.id}
                    style={[
                      createPlayerScreenStyle.classChip,
                      isSelected && createPlayerScreenStyle.classChipSelected,
                    ]}
                    onPress={() => setSelectedClassId(item.id)}
                  >
                    <Text
                      style={[
                        createPlayerScreenStyle.classChipText,
                        isSelected &&
                          createPlayerScreenStyle.classChipTextSelected,
                      ]}
                    >
                      {item.name}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>
          </ScrollView>

          <View style={createPlayerScreenStyle.classInformationsContainer}>
            <Text style={createPlayerScreenStyle.className}>
              {selectedClass?.name}
            </Text>

            <View style={createPlayerScreenStyle.classSection}>
              <Text style={createPlayerScreenStyle.classSectionLabel}>
                Descrição
              </Text>
              <Text style={createPlayerScreenStyle.classDescription}>
                {selectedClass?.description}
              </Text>
            </View>

            <View style={createPlayerScreenStyle.classSection}>
              <Text
                style={[
                  createPlayerScreenStyle.classSectionLabel,
                  createPlayerScreenStyle.advantagesLabel,
                ]}
              >
                Vantagens
              </Text>
              <Text style={createPlayerScreenStyle.classAdvantages}>
                {selectedClass?.advantages}
              </Text>
            </View>

            <View style={createPlayerScreenStyle.classSection}>
              <Text
                style={[
                  createPlayerScreenStyle.classSectionLabel,
                  createPlayerScreenStyle.disadvantagesLabel,
                ]}
              >
                Desvantagens
              </Text>
              <Text style={createPlayerScreenStyle.classDisadvantages}>
                {selectedClass?.disadvantages}
              </Text>
            </View>
          </View>
        </View>

        <View style={createPlayerScreenStyle.confirmButtonSection}>
          <TouchableOpacity
            style={createPlayerScreenStyle.confirmButton}
            onPress={() => {
              if (!name.trim()) {
                alert("Por favor, digite o nome do lutador!");
                return;
              }

              navigation.navigate("Specialization", {
                fighterName: name,
                gender: gender,
                fighterClassId: selectedClassId,
              });
            }}
          >
            <Text style={createPlayerScreenStyle.confirmTextButton}>
              CONTINUAR
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
