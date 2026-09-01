export interface SpecializationChance {
  cacadorDeBracos: number;
  estranguladorKimono: number;
  estranguladorSemKimono: number;
  destruidorDePernas: number;
}

export const SPECIALIZATION_PROBABILITIES: Record<
  number,
  SpecializationChance
> = {
  1: {
    // Guardeiro Ágil
    cacadorDeBracos: 35,
    estranguladorKimono: 20,
    estranguladorSemKimono: 30,
    destruidorDePernas: 15,
  },
  2: {
    // Guardeiro de Pressão
    cacadorDeBracos: 40,
    estranguladorKimono: 40,
    estranguladorSemKimono: 15,
    destruidorDePernas: 5,
  },
  3: {
    // Passador Ágil
    cacadorDeBracos: 35,
    estranguladorKimono: 15,
    estranguladorSemKimono: 35,
    destruidorDePernas: 15,
  },
  4: {
    // Passador de Pressão
    cacadorDeBracos: 45,
    estranguladorKimono: 30,
    estranguladorSemKimono: 15,
    destruidorDePernas: 10,
  },
  5: {
    // Generalista
    cacadorDeBracos: 25,
    estranguladorKimono: 25,
    estranguladorSemKimono: 25,
    destruidorDePernas: 25,
  },
  6: {
    // Caçador de Finalização
    cacadorDeBracos: 20,
    estranguladorKimono: 15,
    estranguladorSemKimono: 35,
    destruidorDePernas: 30,
  },
  7: {
    // Wrestler
    cacadorDeBracos: 15,
    estranguladorKimono: 5,
    estranguladorSemKimono: 65,
    destruidorDePernas: 15,
  },
  8: {
    // Judoca
    cacadorDeBracos: 40,
    estranguladorKimono: 45,
    estranguladorSemKimono: 10,
    destruidorDePernas: 5,
  },
};
