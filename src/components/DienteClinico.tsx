import React from 'react';
import { G, Path, Defs, RadialGradient, Stop, Text as SvgText } from 'react-native-svg';

const DienteClinico = ({ numero, estado, onPress }: any) => {
  const getColor = (e: string) => {
    if (e === 'caries') return '#E74C3C'; // Rojo
    if (e === 'tratado') return '#3498DB'; // Azul
    if (e === 'ausente') return '#BDC3C7'; // Gris
    return '#FFFFFF'; // Sano
  };

  const gradientId = `grad-${numero}`;

  return (
    <G onPress={() => onPress(numero)}>
      <Defs>
        <RadialGradient id={gradientId} cx="50%" cy="50%" rx="50%" ry="50%">
          <Stop offset="0%" stopColor="#FFF" stopOpacity="0.9" />
          <Stop offset="100%" stopColor={getColor(estado)} stopOpacity="1" />
        </RadialGradient>
      </Defs>

      {/* Sombra de profundidad */}
      <Path d="M10 42 C 15 45, 25 45, 30 42" fill="none" stroke="#000" strokeWidth="2" opacity="0.1" />
      
      {/* Cuerpo del Diente Anatómico */}
      <Path
        d="M10 5 C 5 5, 2 10, 2 20 C 2 35, 10 42, 20 42 C 30 42, 38 35, 38 20 C 38 10, 35 5, 30 5 Z"
        fill={`url(#${gradientId})`}
        stroke="#7F8C8D"
        strokeWidth="1.2"
      />
      
      {/* Reflejo de esmalte */}
      <Path d="M8 12 C 10 8, 20 8, 25 12" fill="none" stroke="white" strokeWidth="2" opacity="0.5" />

      <SvgText x="13" y="28" fontSize="11" fontWeight="bold" fill="#2C3E50">{numero}</SvgText>
    </G>
  );
};

export default DienteClinico;