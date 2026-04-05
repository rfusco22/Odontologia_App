import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import axios from 'axios';
import { useAuthStore } from '../store/useAuthStore';

const LoginScreen = () => { // Ya no necesitas { navigation }
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { setToken, setUser } = useAuthStore(); // Extrae ambas
  
  // 2. OBTIENE LA FUNCIÓN PARA GUARDAR EL TOKEN

  const handleLogin = async () => {
    try {
      const response = await axios.post('http://192.168.68.55:3000/api/auth/login', { email, password });

      const { token, user } = response.data;
      console.log("Usuario recibido:", user);

      // 3. ACTUALIZA EL ESTADO GLOBAL
      // Esto hará que App.tsx cambie el Navigator automáticamente
      setToken(token); 
      setUser(user); // <--- Necesitas esta función en tu Store

    } catch (error) {
      console.error(error);
      Alert.alert("Error", "Credenciales inválidas o error de conexión");
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.logo}>🦷 DentalApp</Text>
      <TextInput 
        placeholder="Correo electrónico" 
        style={styles.input} 
        onChangeText={setEmail}
        autoCapitalize="none"
        value={email}
      />
      <TextInput 
        placeholder="Contraseña" 
        style={styles.input} 
        secureTextEntry 
        onChangeText={setPassword}
        value={password}
      />
      <TouchableOpacity style={styles.button} onPress={handleLogin}>
        <Text style={styles.buttonText}>Entrar al Consultorio</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', padding: 30, backgroundColor: '#fff' },
  logo: { fontSize: 32, fontWeight: 'bold', textAlign: 'center', marginBottom: 40, color: '#2c3e50' },
  input: { borderBottomWidth: 1, borderColor: '#ddd', padding: 10, marginBottom: 20, fontSize: 16 },
  button: { backgroundColor: '#3498db', padding: 15, borderRadius: 10, alignItems: 'center' },
  buttonText: { color: '#fff', fontSize: 18, fontWeight: 'bold' }
});

export default LoginScreen;