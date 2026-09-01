import React from "react";
import { Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { SPECIALIZATION_PROBABILITIES } from "../models/Specializations";

import { Roulette, RouletteItem } from "./components/Roulette";

import { specializationStyle } from "./styles/specializationStyle";

export default function SpecializationScreen({ route, navigation }: any) {
  const classId: number = Number(route?.params?.fighterClassId) || 5;

  const chances =
    SPECIALIZATION_PROBABILITIES[classId] || SPECIALIZATION_PROBABILITIES[5];

  const rouletteData: RouletteItem[] = [
    { name: "Caçador de Braços", percentage: chances.cacadorDeBracos },
    {
      name: "Estrangulador de Kimono",
      percentage: chances.estranguladorKimono,
    },
    {
      name: "Estrangulador Sem Kimono",
      percentage: chances.estranguladorSemKimono,
    },
    { name: "Destruidor de Pernas", percentage: chances.destruidorDePernas },
  ];

  return (
    <SafeAreaView style={specializationStyle.container}>
      <View style={specializationStyle.header}>
        <Text style={specializationStyle.title}>
          DEFINIÇÃO DE ESPECIALIZAÇÃO
        </Text>
        <Text style={specializationStyle.subtitle}>
          As probabilidades da roleta adaptaram-se ao seu estilo de jogo.
        </Text>
      </View>

      <Roulette
        data={rouletteData}
        onFinish={(winner) => {
          console.log("Especialização obtida:", winner.name);
        }}
      />
    </SafeAreaView>
  );
}
