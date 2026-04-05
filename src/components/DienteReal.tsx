// src/components/DienteReal.tsx
import React from 'react';
import { View, StyleSheet, TouchableOpacity, Image } from 'react-native';

const DienteReal = ({ numero, estado, onPress, style }: any) => {
  
  const getTexture = () => {
    if (estado === 'caries') return require('../assets/odo/caries_texture.png');
    if (estado === 'tratado') return require('../assets/odo/tratado_texture.png');
    return null;
  };

  const texture = getTexture();

  return (
    <TouchableOpacity 
      style={[styles.container, style]} 
      onPress={() => onPress(numero)}
      activeOpacity={0.7}
    >
      {texture && (
        <Image 
          source={texture} 
          style={styles.texture}
          // 🔥 CLAVE: Usamos 'contain' para que la textura se ajuste
          // al tamaño del diente sin estirarse raro.
          resizeMode="contain" 
        />
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: { 
    // Ajustamos las dimensiones de la zona interactiva
    width: 28, 
    height: 32, 
    // 🔥 ELIMINA ESTO: borderRadius: 5,
    // 🔥 ELIMINA ESTO: backgroundColor: 'rgba(255,0,0,0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    position: 'absolute'
  },
  texture: {
    width: '100%',
    height: '100%',
    // Un toque de opacidad ayuda a que se integre más
    opacity: 0.9, 
  }
});

export default DienteReal;