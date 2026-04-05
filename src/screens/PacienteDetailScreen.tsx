import React, { useEffect, useState } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  ScrollView, 
  TouchableOpacity, 
  ActivityIndicator, 
  Alert 
} from 'react-native';
import axios from 'axios';
import { SafeAreaView } from 'react-native-safe-area-context';

interface Paciente {
  id: number;
  nombre: string;
  cedula: string;
  telefono: string;
  antecedentes_medicos: string;
  fecha_nacimiento: string;
}

const PacienteDetailScreen = ({ route, navigation }: any) => {
  // Recibimos el ID del paciente desde la navegación
  const { paciente: pacienteData } = route.params || {};

  // 1. Si ya tenemos datos, NO mostramos el ActivityIndicator (loading: false)
  const [paciente, setPaciente] = useState<Paciente | null>(pacienteData || null);
  const [loading, setLoading] = useState(!pacienteData);

  const fetchDetallePaciente = async () => {
    try {
      // USA TU IP REAL: 192.168.68.55
      const id = route.params?.pacienteId || pacienteData?.id;
      const response = await axios.get(`http://192.168.68.55:3000/api/pacientes/${id}`);
      setPaciente(response.data);
    } catch (error) {
      // Solo mostramos alerta si realmente falla la red
      console.log("Error de red:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    // Solo hacemos el fetch si por alguna razón no llegó el objeto desde la lista
    if (!pacienteData) {
      fetchDetallePaciente();
    }
  }, []);

  useEffect(() => {
    // 2. Solo vamos al servidor si el objeto está incompleto 
    // o si queremos asegurar que tenemos los antecedentes más recientes
    if (!pacienteData || !pacienteData.antecedentes_medicos) {
      fetchDetallePaciente();
    } else {
      setLoading(false); // Aseguramos que el loading se apague
    }
  }, [pacienteData]);

  if (loading) return <ActivityIndicator size="large" style={{ flex: 1 }} />;

  return (
    <SafeAreaView style={styles.container} edges={['bottom']}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        
        {/* Tarjeta de Información Principal */}
        <View style={styles.card}>
          <Text style={styles.label}>Nombre Completo</Text>
          <Text style={styles.value}>{paciente?.nombre}</Text>
          
          <View style={styles.row}>
            <View style={{ flex: 1 }}>
              <Text style={styles.label}>Cédula</Text>
              <Text style={styles.value}>{paciente?.cedula}</Text>
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.label}>Teléfono</Text>
              <Text style={styles.value}>{paciente?.telefono}</Text>
            </View>
          </View>
        </View>

        {/* Tarjeta de Antecedentes */}
        <View style={styles.card}>
          <Text style={styles.label}>Antecedentes Médicos</Text>
          <Text style={styles.textBlock}>
            {paciente?.antecedentes_medicos || "Sin antecedentes registrados."}
          </Text>
        </View>

        {/* Sección de Acciones Rápidas */}
        <Text style={styles.sectionTitle}>Acciones Clínicas</Text>
        
        <TouchableOpacity 
          style={[styles.actionButton, { backgroundColor: '#3498db' }]}
          onPress={() => navigation.navigate('Odontograma', { paciente })}
        >
          <Text style={styles.actionButtonText}>Ver Odontograma 🦷</Text>
        </TouchableOpacity>

        <TouchableOpacity 
          style={[styles.actionButton, { backgroundColor: '#2ecc71' }]}
          onPress={() => navigation.navigate('NuevaCita', { paciente })}
        >
          <Text style={styles.actionButtonText}>Agendar Nueva Cita 📅</Text>
        </TouchableOpacity>

        <TouchableOpacity 
          style={[styles.actionButton, { backgroundColor: '#e74c3c', marginTop: 20 }]}
          onPress={() => Alert.alert("Eliminar", "¿Seguro que desea eliminar este paciente?")}
        >
          <Text style={styles.actionButtonText}>Eliminar Registro</Text>
        </TouchableOpacity>

      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F4F7F6' },
  scrollContent: { padding: 20 },
  card: { 
    backgroundColor: '#fff', 
    borderRadius: 15, 
    padding: 20, 
    marginBottom: 20,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
  },
  label: { fontSize: 12, color: '#95a5a6', textTransform: 'uppercase', letterSpacing: 1, marginBottom: 5 },
  value: { fontSize: 18, fontWeight: 'bold', color: '#2c3e50', marginBottom: 15 },
  row: { flexDirection: 'row', justifyContent: 'space-between' },
  textBlock: { fontSize: 16, color: '#34495e', lineHeight: 22 },
  sectionTitle: { fontSize: 18, fontWeight: 'bold', color: '#2c3e50', marginBottom: 15, marginTop: 10 },
  actionButton: { 
    padding: 18, 
    borderRadius: 12, 
    alignItems: 'center', 
    marginBottom: 12,
    elevation: 2 
  },
  actionButtonText: { color: '#fff', fontSize: 16, fontWeight: 'bold' }
});

export default PacienteDetailScreen;