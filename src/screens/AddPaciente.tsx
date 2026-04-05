import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert, ScrollView } from 'react-native';
import axios from 'axios';
import { useNavigation } from '@react-navigation/native';

const API_URL = 'http://192.168.68.55:3000/api'; // La IP de tu backend en el Mac

export default function AddPaciente() {
  const navigation = useNavigation();
  const [form, setForm] = useState({
    nombre: '',
    cedula: '',
    telefono: '',
    email: '',
  });

  const handleSave = async () => {
    if (!form.nombre || !form.cedula) {
      Alert.alert('Error', 'Nombre y Cédula son obligatorios');
      return;
    }

    try {
      await axios.post(`${API_URL}/pacientes`, form);
      Alert.alert('Éxito', 'Paciente registrado correctamente');
      navigation.goBack(); // Vuelve al Home
    } catch (error) {
      console.error(error);
      Alert.alert('Error', 'No se pudo conectar con el servidor');
    }
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.label}>Nombre Completo</Text>
      <TextInput 
        style={styles.input} 
        value={form.nombre} 
        onChangeText={(t) => setForm({...form, nombre: t})} 
        placeholder="Ej. Juan Pérez"
      />

      <Text style={styles.label}>Cédula</Text>
      <TextInput 
        style={styles.input} 
        value={form.cedula} 
        onChangeText={(t) => setForm({...form, cedula: t})} 
        keyboardType="numeric"
      />

      <Text style={styles.label}>Teléfono</Text>
      <TextInput 
        style={styles.input} 
        value={form.telefono} 
        onChangeText={(t) => setForm({...form, telefono: t})} 
        keyboardType="phone-pad"
      />

      <TouchableOpacity style={styles.button} onPress={handleSave}>
        <Text style={styles.buttonText}>Guardar Paciente</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#fff' },
  label: { fontSize: 16, fontWeight: 'bold', marginBottom: 5, color: '#2c3e50' },
  input: { borderWidth: 1, borderColor: '#ccc', padding: 12, borderRadius: 8, marginBottom: 20 },
  button: { backgroundColor: '#2ecc71', padding: 15, borderRadius: 10, alignItems: 'center' },
  buttonText: { color: '#fff', fontSize: 18, fontWeight: 'bold' }
});