export type FighterClass = {
  id: number;
  name: string;
  description: string;
  advantages: string;
  disadvantages: string;
};

export const FIGHTER_CLASSES: FighterClass[] = [
  {
    id: 1,
    name: "Guardeiro Ágil",
    description:
      "Especialista em guardas abertas, inversões rápidas, berimbolo e invertida.",
    advantages:
      "Altíssima retenção de guarda, facilidade para pegar as costas do oponente e muito imprevisível.",
    disadvantages:
      "Vulnerável contra passadores de pressão pesados que consigam anular o quadril, exige alto gasto de flexibilidade e tempo de reação.",
  },
  {
    id: 2,
    name: "Guardeiro de Pressão",
    description:
      "Foco em guarda fechada, laço e aranha. Controla as pegadas do rival, anula o ataque e raspa com alavancas puras.",
    advantages:
      "Excelente controle de ritmo de luta, dita onde o oponente pode se mover e reduz drasticamente os riscos de ser finalizado por cima.",
    disadvantages:
      "Depende muito do uso de kimono (menos eficiente no No-Gi) e possui pouca mobilidade para ataques explosivos de longa distância.",
  },
  {
    id: 3,
    name: "Passador Ágil",
    description:
      "Usa movimentação rápida, mudanças de direção, saltos (cartwheel) e toureando para sobrecarregar a reação da guarda.",
    advantages:
      "Alta velocidade de transição, facilidade para contornar guardas muito fechadas ou pesadas e pontua rápido.",
    disadvantages:
      "Gasta mais da própria energia para se mover e, se cometer um erro de equilíbrio, cede posições de domínio facilmente.",
  },
  {
    id: 4,
    name: "Passador de Pressão",
    description:
      "Joga por cima amassando, com foco em anular os quadris do rival e desgastar o gás do oponente até a passagem ou montada.",
    advantages:
      "Alto controle de posição, consome a energia/gás do oponente e dificilmente sofre raspagens explosivas.",
    disadvantages:
      "Movimentação mais lenta e é vulnerável a ataques de perna (leglocks) e estrangulamentos de oportunidade se avançar afobado.",
  },
  {
    id: 5,
    name: "Generalista",
    description:
      "Atua com eficiência em todas as posições usando técnicas fundamentais de passagem, raspagem e defesa.",
    advantages:
      "Atributos equilibrados. Adapta-se facilmente ao estilo do adversário e não possui fraquezas graves a serem exploradas.",
    disadvantages:
      "Não possui bônus extremos de finalização ou força e pode ser superado por um especialista na área de domínio dele.",
  },
  {
    id: 6,
    name: "Caçador de Finalização",
    description:
      "Aceita perder posições para encaixar botes rápidos de estrangulamento ou armlock. Alto risco, alta recompensa.",
    advantages:
      "Alta probabilidade de encerrar a luta a qualquer momento pela precisão de encaixe dos golpes.",
    disadvantages:
      "Perde posições e concede pontos ao arriscar golpes em momentos errados, portanto possui baixa eficiência para vencer lutas por pontos.",
  },
  {
    id: 7,
    name: "Wrestler",
    description:
      "Domina a luta em pé com entradas de quedas explosivas (single/double leg). Decide se a luta vai para o chão e já cai em posição dominante.",
    advantages:
      "Domínio absoluto da luta em pé, excelente resistência e estabilidade e facilidade para cair por cima já pontuando.",
    disadvantages:
      "Menor familiaridade em se defender jogando de costas no chão (por baixo) e suscetível a guilhotinas durante a entrada de queda.",
  },
  {
    id: 8,
    name: "Judoca",
    description:
      "Focado em pegadas de kimono em pé, quedas de grande amplitude (ippon seoi nage, harai goshi) e imobilizações pesadas.",
    advantages:
      "Quedas de alto impacto que desgastam o oponente, controle firme de pegadas no kimono e estabilização pesada após derrubar.",
    disadvantages:
      "Perde grande parte do seu arsenal em lutas No-Gi (sem kimono) e é vulnerável contra oponentes que entram em quedas baixas nas pernas.",
  },
];
