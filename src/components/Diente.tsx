import React from 'react';
import { G, Path, Rect, Text as SvgText } from 'react-native-svg';

const Diente = ({ numero, estado, onPress }: any) => {
  const getPartColor = (partEstado: string) => {
    if (partEstado === 'caries') return '#C0392B';
    if (partEstado === 'tratado') return '#2980B9';
    if (partEstado === 'ausente') return '#D5DBDB';
    return '#FFFFFF';
  };

  return (
    <G onPress={() => onPress(numero)}>
      {/* Sombra de profundidad */}
      <Rect x="2" y="2" width="40" height="40" rx="8" fill="#000" opacity="0.05" />
      
      {/* Base del Diente (Esmalte Humano) */}
      <Rect x="0" y="0" width="40" height="40" rx="8" fill="#FDFEFE" stroke="#AEB6BF" strokeWidth="1" />
      
      {/* Caras del diente (Cruz Anatómica) */}
      {/* Superior */}
      <Path d="M0 0 L40 0 L30 10 L10 10 Z" fill={getPartColor(estado)} stroke="#D5DBDB" />
      {/* Inferior */}
      <Path d="M0 40 L40 40 L30 30 L10 30 Z" fill={getPartColor(estado)} stroke="#D5DBDB" />
      {/* Izquierda */}
      <Path d="M0 0 L0 40 L10 30 L10 10 Z" fill={getPartColor(estado)} stroke="#D5DBDB" />
      {/* Derecha */}
      <Path d="M40 0 L40 40 L30 30 L30 10 Z" fill={getPartColor(estado)} stroke="#D5DBDB" />
      {/* Centro (Fosa) */}
      <Rect x="10" y="10" width="20" height="20" fill={getPartColor(estado)} stroke="#D5DBDB" />

      <SvgText x="15" y="52" fontSize="10" fontWeight="bold" fill="#566573">{numero}</SvgText>
    </G>
  );
};

export default Diente;