import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, Alert, ScrollView, ActivityIndicator } from 'react-native';
import { useAuthStore } from '../store/useAuthStore';
import { Ionicons } from '@expo/vector-icons';
import axios from 'axios';

const MisDatosScreen = () => {
  const { user, token } = useAuthStore();
  
  const [nombre, setNombre] = useState(user?.nombre || '');
  const [email, setEmail] = useState(user?.email || user?.correo || '');
  const [isEditing, setIsEditing] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleAction = async () => {
    // Si no está editando, simplemente activamos el modo edición
    if (!isEditing) {
      setIsEditing(true);
      return;
    }

    // Si ya está editando, procedemos a Guardar
    if (!nombre || !email) {
      return Alert.alert("Error", "Los campos no pueden estar vacíos.");
    }

    setLoading(true);
    try {
      // API CALL (Descomenta cuando conectes el backend)
      /*
      await axios.put('http://192.168.68.55:3000/api/usuarios/perfil', 
        { nombre, correo: email },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      */
      
      // Simulación de guardado
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      Alert.alert("Éxito", "Datos actualizados correctamente.");
      setIsEditing(false); // Volvemos a modo lectura
    } catch (error) {
      Alert.alert("Error", "No se pudo conectar con el servidor.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ paddingBottom: 40 }}>
      
      <Text style={styles.label}>Nombre Completo</Text>
      <TextInput 
        style={[styles.input, isEditing && styles.inputEditing]} 
        value={nombre}
        onChangeText={setNombre} 
        editable={isEditing} // Solo editable si isEditing es true
      />
      
      <Text style={styles.label}>Correo Electrónico</Text>
      <TextInput 
        style={[styles.input, isEditing && styles.inputEditing]} 
        value={email}
        onChangeText={setEmail} 
        keyboardType="email-address"
        autoCapitalize="none"
        editable={isEditing}
      />
      
      <View style={styles.actionContainer}>
        {loading ? (
          <ActivityIndicator size="large" color="#2ECC71" />
        ) : (
          <TouchableOpacity 
            style={[styles.btn, isEditing ? styles.btnSave : styles.btnEdit]} 
            onPress={handleAction}
            activeOpacity={0.8}
          >
            <Ionicons 
              name={isEditing ? "checkmark-circle-outline" : "create-outline"} 
              size={20} 
              color="#FFF" 
            />
            <Text style={styles.btnText}>
              {isEditing ? "Guardar" : "Editar Datos"}
            </Text>
          </TouchableOpacity>
        )}
      </View>
      
      <Text style={styles.infoFooter}>
        Nota: Al guardar, los cambios se reflejarán en tu perfil de usuario de la clínica.
      </Text>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 25, backgroundColor: '#F8FAFC' },
  label: { fontSize: 13, fontWeight: '800', color: '#94A3B8', textTransform: 'uppercase', letterSpacing: 1, marginBottom: 8 },
  input: { 
    backgroundColor: '#FFF', 
    padding: 16, 
    borderRadius: 15, 
    marginBottom: 20, 
    borderWidth: 1, 
    borderColor: '#E2E8F0',
    fontSize: 16,
    color: '#94A3B8', // Color grisáceo cuando no se edita
    fontWeight: '500'
  },
  inputEditing: { 
    borderColor: '#3498DB', 
    color: '#1E293B', // Color oscuro cuando sí se edita
    borderWidth: 1.5,
  },
  actionContainer: { marginTop: 10 },
  btn: { 
    padding: 18, 
    borderRadius: 15, 
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'center',
    elevation: 4,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
  },
  btnEdit: {
    backgroundColor: '#1E293B', // Color oscuro para modo lectura
  },
  btnSave: { 
    backgroundColor: '#2ECC71', // ✅ Color VERDE para modo edición (Guardar)
  },
  btnText: { color: '#FFF', fontWeight: 'bold', fontSize: 16, marginLeft: 10 },
  infoFooter: { textAlign: 'center', color: '#94A3B8', fontSize: 12, marginTop: 30, lineHeight: 18 }
});

export default MisDatosScreen;