import React, { useRef, useState } from "react";
import { Animated, Easing, Text, TouchableOpacity, View } from "react-native";
import Svg, { Circle, G, Path, Text as SvgText } from "react-native-svg";

import { rouletteStyle } from "../styles/rouletteStyle";

export interface RouletteItem {
  name: string;
  percentage: number;
  color?: string;
}

interface RouletteProps {
  data: RouletteItem[];
  onFinish?: (winner: RouletteItem) => void;
}

const DEFAULT_COLORS = [
  "#1e1e24",
  "#2a2a32",
  "#3a3a45",
  "#4a4a56",
  "#2d2d38",
  "#18181c",
  "#33333f",
  "#25252e",
];

export const Roulette: React.FC<RouletteProps> = ({ data, onFinish }) => {
  const [isSpinning, setIsSpinning] = useState(false);
  const [result, setResult] = useState<string | null>(null);

  const animatedValue = useRef(new Animated.Value(0)).current;
  const currentRotation = useRef(0);

  const size = 320;
  const radius = size / 2;

  let accumulatedAngle = 0;
  const slices = data.map((item, index) => {
    const angle = (item.percentage / 100) * 360;
    const startAngle = accumulatedAngle;
    const endAngle = accumulatedAngle + angle;
    accumulatedAngle += angle;

    return {
      ...item,
      startAngle,
      endAngle,
      color: item.color || DEFAULT_COLORS[index % DEFAULT_COLORS.length],
    };
  });

  const getCoordinatesForAngle = (deg: number, customRadius = radius) => {
    const rad = (deg - 90) * (Math.PI / 180);
    return [
      radius + customRadius * Math.cos(rad),
      radius + customRadius * Math.sin(rad),
    ];
  };

  const spin = () => {
    if (isSpinning || data.length === 0) return;

    setIsSpinning(true);
    setResult(null);

    const randomExtraDegrees = Math.floor(Math.random() * 360);
    const targetRotation =
      currentRotation.current + 360 * 5 + randomExtraDegrees;

    Animated.timing(animatedValue, {
      toValue: targetRotation,
      duration: 4000,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: true,
    }).start(() => {
      currentRotation.current = targetRotation;
      setIsSpinning(false);

      const actualRotation = targetRotation % 360;
      const pointerAngle = (360 - actualRotation) % 360;

      const winningItem = slices.find(
        (slice) =>
          pointerAngle >= slice.startAngle && pointerAngle < slice.endAngle,
      );

      const winner = winningItem || slices[0];
      setResult(winner.name);

      if (onFinish) {
        onFinish(winner);
      }
    });
  };

  const rotateInterpolate = animatedValue.interpolate({
    inputRange: [0, 360],
    outputRange: ["0deg", "360deg"],
  });

  return (
    <View style={rouletteStyle.container}>
      <View style={{ width: size, height: size, alignItems: "center" }}>
        <View style={rouletteStyle.pointer} />

        <Animated.View style={{ transform: [{ rotate: rotateInterpolate }] }}>
          <Svg width={size} height={size}>
            <G>
              {slices.map((slice, i) => {
                const [startX, startY] = getCoordinatesForAngle(
                  slice.startAngle,
                );
                const [endX, endY] = getCoordinatesForAngle(slice.endAngle);
                const largeArcFlag =
                  slice.endAngle - slice.startAngle > 180 ? 1 : 0;

                const pathData = [
                  `M ${radius} ${radius}`,
                  `L ${startX} ${startY}`,
                  `A ${radius} ${radius} 0 ${largeArcFlag} 1 ${endX} ${endY}`,
                  "Z",
                ].join(" ");

                const midAngle =
                  slice.startAngle + (slice.endAngle - slice.startAngle) / 2;

                const [textX, textY] = getCoordinatesForAngle(
                  midAngle,
                  radius * 0.65,
                );

                return (
                  <G key={i}>
                    <Path
                      d={pathData}
                      fill={slice.color}
                      stroke="#121214"
                      strokeWidth="2"
                    />
                    <SvgText
                      x={textX}
                      y={textY}
                      fill="#ffffff"
                      fontSize="9"
                      fontWeight="bold"
                      textAnchor="middle"
                      alignmentBaseline="middle"
                      transform={`rotate(${midAngle + 90}, ${textX}, ${textY})`}
                    >
                      {slice.name}
                    </SvgText>
                  </G>
                );
              })}
              <Circle
                cx={radius}
                cy={radius}
                r={18}
                fill="#ffb703"
                stroke="#121214"
                strokeWidth="3"
              />
            </G>
          </Svg>
        </Animated.View>
      </View>

      <TouchableOpacity
        style={[
          rouletteStyle.button,
          isSpinning && rouletteStyle.buttonDisabled,
        ]}
        onPress={spin}
        disabled={isSpinning}
        activeOpacity={0.8}
      >
        <Text style={rouletteStyle.buttonText}>
          {isSpinning ? "GIRANDO..." : "GIRAR ROLETA"}
        </Text>
      </TouchableOpacity>

      {result && (
        <View style={rouletteStyle.resultContainer}>
          <Text style={rouletteStyle.resultLabel}>Especialização obtida:</Text>
          <Text style={rouletteStyle.resultText}>{result}</Text>
        </View>
      )}
    </View>
  );
};
