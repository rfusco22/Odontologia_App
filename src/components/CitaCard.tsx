import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';

interface Props {
  paciente: string;
  hora: string;
  motivo: string;
  onPress: () => void;
}

export const CitaCard = ({ paciente, hora, motivo, onPress }: Props) => (
  <TouchableOpacity style={styles.card} onPress={onPress}>
    <View>
      <Text style={styles.hora}>{hora}</Text>
      <Text style={styles.nombre}>{paciente}</Text>
      <Text style={styles.motivo}>{motivo}</Text>
    </View>
    <View style={styles.indicator} />
  </TouchableOpacity>
);

const styles = StyleSheet.create({
  card: { backgroundColor: '#fff', padding: 15, borderRadius: 12, marginBottom: 10, flexDirection: 'row', justifyContent: 'space-between', elevation: 2 },
  hora: { color: '#3498db', fontWeight: 'bold' },
  nombre: { fontSize: 18, fontWeight: '600', marginVertical: 4 },
  motivo: { color: '#7f8c8d' },
  indicator: { width: 5, backgroundColor: '#3498db', borderRadius: 5 }
});