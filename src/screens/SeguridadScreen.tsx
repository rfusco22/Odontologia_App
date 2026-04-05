import React, { useState } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  TextInput, 
  TouchableOpacity, 
  Alert, 
  KeyboardAvoidingView, // 👈 Este es el que faltaba
  Platform 
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const SeguridadScreen = () => {
  const [passwords, setPasswords] = useState({ actual: '', nueva: '', confirmar: '' });

  const handleUpdate = () => {
    if (!passwords.actual || !passwords.nueva || !passwords.confirmar) {
      return Alert.alert("Error", "Todos los campos son obligatorios");
    }
    if (passwords.nueva !== passwords.confirmar) {
      return Alert.alert("Error", "La nueva contraseña no coincide");
    }
    Alert.alert("Éxito", "Contraseña actualizada correctamente");
  };

  return (
    <KeyboardAvoidingView 
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'} 
      style={styles.container}
    >
      <View style={styles.card}>
        <Text style={styles.title}>Cambiar Contraseña</Text>
        <Text style={styles.subtitle}>Asegúrate de usar una clave segura para proteger tus datos clínicos.</Text>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>Contraseña Actual</Text>
          <TextInput 
            style={styles.input} 
            secureTextEntry 
            placeholder="••••••••"
            onChangeText={(t) => setPasswords({...passwords, actual: t})}
          />
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>Nueva Contraseña</Text>
          <TextInput 
            style={styles.input} 
            secureTextEntry 
            placeholder="Mínimo 8 caracteres"
            onChangeText={(t) => setPasswords({...passwords, nueva: t})}
          />
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>Confirmar Nueva Contraseña</Text>
          <TextInput 
            style={styles.input} 
            secureTextEntry 
            placeholder="Repite la contraseña"
            onChangeText={(t) => setPasswords({...passwords, confirmar: t})}
          />
        </View>

        <TouchableOpacity style={styles.btn} onPress={handleUpdate}>
          <Ionicons name="lock-closed" size={20} color="#FFF" />
          <Text style={styles.btnText}>Actualizar Seguridad</Text>
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8FAFC', padding: 20 },
  card: { backgroundColor: '#FFF', padding: 25, borderRadius: 24, elevation: 5, shadowColor: '#000', shadowOpacity: 0.05, shadowRadius: 15 },
  title: { fontSize: 20, fontWeight: 'bold', color: '#1E293B', marginBottom: 10 },
  subtitle: { fontSize: 14, color: '#64748B', marginBottom: 25, lineHeight: 20 },
  inputGroup: { marginBottom: 20 },
  label: { fontSize: 13, fontWeight: '700', color: '#334155', marginBottom: 8 },
  input: { backgroundColor: '#F1F5F9', padding: 15, borderRadius: 15, fontSize: 16 },
  btn: { backgroundColor: '#1E293B', padding: 18, borderRadius: 15, flexDirection: 'row', justifyContent: 'center', alignItems: 'center', marginTop: 10 },
  btnText: { color: '#FFF', fontWeight: 'bold', marginLeft: 10, fontSize: 16 }
});

export default SeguridadScreen;