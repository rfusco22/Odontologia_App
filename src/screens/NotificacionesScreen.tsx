import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, FlatList, TextInput, TouchableOpacity, Alert, ActivityIndicator } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import axios from 'axios';
import { useAuthStore } from '../store/useAuthStore';

const NotificacionesScreen = () => {
  const { token } = useAuthStore();
  const [pacientes, setPacientes] = useState<any[]>([]);
  const [seleccionados, setSeleccionados] = useState<number[]>([]);
  const [titulo, setTitulo] = useState('');
  const [mensaje, setMensaje] = useState('');
  const [loading, setLoading] = useState(false);

  // 1. Cargar lista de pacientes al entrar
  useEffect(() => {
    fetchPacientes();
  }, []);

  const fetchPacientes = async () => {
    try {
      const res = await axios.get('http://192.168.68.55:3000/api/pacientes', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setPacientes(res.data);
    } catch (e) {
      Alert.alert("Error", "No se pudo cargar la lista de pacientes.");
    }
  };

  const toggleSeleccion = (id: number) => {
    if (seleccionados.includes(id)) {
      setSeleccionados(seleccionados.filter(i => i !== id));
    } else {
      setSeleccionados([...seleccionados, id]);
    }
  };

  const handleEnviar = async (enviarATodos = false) => {
    if (!mensaje) return Alert.alert("Error", "El mensaje es obligatorio.");
    if (!enviarATodos && seleccionados.length === 0) return Alert.alert("Error", "Selecciona al menos un paciente.");

    setLoading(true);
    try {
      await axios.post('http://192.168.68.55:3000/api/push/enviar-flexible', {
        destinatarios: seleccionados,
        enviarATodos,
        titulo: titulo || "Aviso de la Clínica",
        mensaje
      }, { headers: { Authorization: `Bearer ${token}` } });

      Alert.alert("Éxito", "Notificaciones enviadas correctamente.");
      setMensaje('');
      setSeleccionados([]);
    } catch (e) {
      Alert.alert("Error", "Hubo un fallo en el envío masivo.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      {/* SECCIÓN DE MENSAJE */}
      <View style={styles.formCard}>
        <TextInput 
          style={styles.inputTitle} 
          placeholder="Título (Opcional)" 
          value={titulo} 
          onChangeText={setTitulo}
          placeholderTextColor="#94A3B8"
        />
        <TextInput 
          style={styles.inputMessage} 
          placeholder="Escribe el mensaje aquí..." 
          multiline 
          value={mensaje} 
          onChangeText={setMensaje}
          placeholderTextColor="#94A3B8"
        />
        
        <View style={styles.buttonRow}>
          <TouchableOpacity 
            style={[styles.btn, styles.btnAll]} 
            onPress={() => handleEnviar(true)}
            disabled={loading}
          >
            <Text style={styles.btnText}>Enviar a Todos</Text>
          </TouchableOpacity>
          
          <TouchableOpacity 
            style={[styles.btn, styles.btnSelected]} 
            onPress={() => handleEnviar(false)}
            disabled={loading}
          >
            {loading ? <ActivityIndicator color="#fff" /> : <Text style={styles.btnText}>Enviar ({seleccionados.length})</Text>}
          </TouchableOpacity>
        </View>
      </View>

      {/* LISTA DE PACIENTES */}
      <Text style={styles.listTitle}>Seleccionar Pacientes</Text>
      <FlatList
        data={pacientes}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <TouchableOpacity 
            style={[styles.patientItem, seleccionados.includes(item.id) && styles.patientSelected]} 
            onPress={() => toggleSeleccion(item.id)}
          >
            <Ionicons 
              name={seleccionados.includes(item.id) ? "checkbox" : "square-outline"} 
              size={24} 
              color={seleccionados.includes(item.id) ? "#2ECC71" : "#CBD5E1"} 
            />
            <View style={styles.patientInfo}>
              <Text style={styles.patientName}>{item.nombre}</Text>
              <Text style={styles.patientRole}>{item.cedula || 'Paciente'}</Text>
            </View>
          </TouchableOpacity>
        )}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8FAFC', padding: 20 },
  formCard: { backgroundColor: '#FFF', borderRadius: 20, padding: 15, elevation: 5, shadowColor: '#000', shadowOpacity: 0.1, shadowRadius: 10, marginBottom: 20 },
  inputTitle: { fontSize: 16, fontWeight: 'bold', borderBottomWidth: 1, borderBottomColor: '#F1F5F9', paddingVertical: 10, color: '#1E293B' },
  inputMessage: { fontSize: 15, height: 80, textAlignVertical: 'top', paddingVertical: 10, color: '#334155' },
  buttonRow: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 15 },
  btn: { paddingVertical: 12, borderRadius: 12, alignItems: 'center', flex: 0.48 },
  btnAll: { backgroundColor: '#1E293B' },
  btnSelected: { backgroundColor: '#2ECC71' },
  btnText: { color: '#FFF', fontWeight: 'bold', fontSize: 14 },
  listTitle: { fontSize: 12, fontWeight: '800', color: '#94A3B8', textTransform: 'uppercase', marginBottom: 15, letterSpacing: 1 },
  patientItem: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#FFF', padding: 15, borderRadius: 15, marginBottom: 10, borderWidth: 1, borderColor: '#F1F5F9' },
  patientSelected: { borderColor: '#2ECC71', backgroundColor: '#F0FFF4' },
  patientInfo: { marginLeft: 15 },
  patientName: { fontSize: 16, fontWeight: '600', color: '#334155' },
  patientRole: { fontSize: 12, color: '#94A3B8' }
});

export default NotificacionesScreen;