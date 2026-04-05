import React, { useState, useEffect } from 'react';
import { 
  View, Text, StyleSheet, TouchableOpacity, TextInput, Alert, 
  ScrollView, ActivityIndicator, KeyboardAvoidingView, Platform, Modal, FlatList
} from 'react-native';
import axios from 'axios';
import DateTimePicker from '@react-native-community/datetimepicker';
import { Ionicons } from '@expo/vector-icons';
import { useAuthStore } from '../store/useAuthStore'; // ✅ Asegúrate de importar el store

const COLORS = {
  primary: '#2C3E50',
  accent: '#3498DB',
  background: '#F8F9F9',
  white: '#FFFFFF',
  text: '#34495E',
  border: '#E5E8E8',
};

const NuevaCitaScreen = ({ navigation }: any) => {
  const user = useAuthStore((state) => state.user);
  const [pacientes, setPacientes] = useState([]);
  const [selectedPaciente, setSelectedPaciente] = useState<any>(null);
  const [date, setDate] = useState(new Date());
  
  // Modals y Selectores
  const [showPacienteModal, setShowPacienteModal] = useState(false);
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [showTimePicker, setShowTimePicker] = useState(false);
  
  const [motivo, setMotivo] = useState('');
  const [loading, setLoading] = useState(true);

  const handleFocusMotivo = () => {
    // Cerramos todo antes de que suba el teclado
    setShowDatePicker(false);
    setShowTimePicker(false);
    };

  useEffect(() => {
    const getPacientes = async () => {
      try {
        const res = await axios.get('http://192.168.68.55:3000/api/pacientes');
        setPacientes(res.data);
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    };
    getPacientes();
  }, []);

  const handleGuardarCita = async () => {
    if (!selectedPaciente) return Alert.alert("Campo Obligatorio", "Selecciona un paciente.");
    if (!motivo.trim()) return Alert.alert("Campo Obligatorio", "Ingresa el motivo.");

    try {
      // ✅ EXTRAER COMPONENTES LOCALES (Evita el desfase de 4 horas)
      const pad = (n: number) => n < 10 ? `0${n}` : n;
      
      const yyyy = date.getFullYear();
      const mm = pad(date.getMonth() + 1);
      const dd = pad(date.getDate());
      const hh = pad(date.getHours());
      const min = pad(date.getMinutes());
      const ss = pad(date.getSeconds());

      // Formato final: YYYY-MM-DD HH:mm:ss (Hora local de Venezuela)
      const formattedDate = `${yyyy}-${mm}-${dd} ${hh}:${min}:${ss}`;

      await axios.post('http://192.168.68.55:3000/api/citas', {
        paciente_id: selectedPaciente.id,
        odontologo_id: user?.id,
        fecha_hora: formattedDate,
        motivo: motivo.trim(),
        estado: 'pendiente'
      });

      Alert.alert("🎉 ¡Éxito!", "Cita agendada con la hora exacta.");
      navigation.goBack();
    } catch (error: any) {
      console.error("Error al guardar:", error.response?.data || error.message);
      Alert.alert("❌ Error", "Hubo un problema al conectar con la base de datos.");
    }
};

  return (
    <KeyboardAvoidingView 
        style={{ flex: 1 }} 
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 100 : 0} // Ajusta esto para que el botón azul no se tape
        >
        <ScrollView 
            style={styles.container}
            // Esto permite que al hacer scroll, el teclado se oculte solo
            keyboardDismissMode="on-drag" 
        >
        
        {/* 1. SELECTOR DE PACIENTE (BOTÓN MODERNO) */}
        <Text style={styles.label}>1. Paciente</Text>
        <TouchableOpacity style={styles.selectBtn} onPress={() => setShowPacienteModal(true)}>
          <Ionicons name="person-outline" size={20} color={COLORS.accent} />
          <Text style={styles.selectBtnText}>
            {selectedPaciente ? selectedPaciente.nombre : "Toca para elegir paciente..."}
          </Text>
          <Ionicons name="chevron-forward" size={18} color={COLORS.border} />
        </TouchableOpacity>

        {/* 2. SELECTOR DE FECHA */}
        <Text style={styles.label}>2. Fecha de Cita</Text>
        <TouchableOpacity 
          style={styles.selectBtn} 
          onPress={() => { setShowDatePicker(true); setShowTimePicker(false); }}
        >
          <Ionicons name="calendar-outline" size={20} color={COLORS.accent} />
          <Text style={styles.selectBtnText}>{date.toLocaleDateString()}</Text>
          <Ionicons name="chevron-down" size={18} color={COLORS.border} />
        </TouchableOpacity>

        {showDatePicker && (
          <View style={styles.inlinePicker}>
            <DateTimePicker
              value={date}
              mode="date"
              display="inline"
              onChange={(e, d) => { setShowDatePicker(Platform.OS === 'ios'); if(d) setDate(d); }}
            />
            {Platform.OS === 'ios' && (
              <TouchableOpacity onPress={() => setShowDatePicker(false)} style={styles.doneBtn}>
                <Text style={styles.doneText}>Confirmar Fecha</Text>
              </TouchableOpacity>
            )}
          </View>
        )}

        {/* 3. SELECTOR DE HORA */}
        <Text style={styles.label}>3. Hora</Text>
        <TouchableOpacity 
          style={styles.selectBtn} 
          onPress={() => { setShowTimePicker(true); setShowDatePicker(false); }}
        >
          <Ionicons name="time-outline" size={20} color={COLORS.accent} />
          <Text style={styles.selectBtnText}>
            {date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
          </Text>
          <Ionicons name="chevron-down" size={18} color={COLORS.border} />
        </TouchableOpacity>

        {showTimePicker && (
          <View style={styles.inlinePicker}>
            <DateTimePicker
              value={date}
              mode="time"
              display="spinner"
              onChange={(e, d) => { if(d) setDate(d); }}
            />
            <TouchableOpacity onPress={() => setShowTimePicker(false)} style={styles.doneBtn}>
              <Text style={styles.doneText}>Confirmar Hora</Text>
            </TouchableOpacity>
          </View>
        )}

        {/* 4. MOTIVO */}
        <Text style={styles.label}>4. Motivo de Consulta</Text>
        <View style={styles.textAreaContainer}>
          <TextInput
            style={styles.textArea}
            placeholder="Escribe el diagnóstico o motivo aquí..."
            multiline
            value={motivo}
            onChangeText={setMotivo}
            onFocus={handleFocusMotivo}
          />
        </View>

        <TouchableOpacity style={styles.submitBtn} onPress={handleGuardarCita}>
          <Text style={styles.submitBtnText}>Agendar Cita 🦷</Text>
        </TouchableOpacity>

        {/* MODAL PARA ELEGIR PACIENTE */}
        <Modal visible={showPacienteModal} animationType="slide" transparent={true}>
          <View style={styles.modalOverlay}>
            <View style={styles.modalContent}>
              <Text style={styles.modalTitle}>Seleccionar Paciente</Text>
              {loading ? <ActivityIndicator color={COLORS.accent} /> : (
                <FlatList
                  data={pacientes}
                  keyExtractor={(item: any) => item.id.toString()}
                  renderItem={({ item }) => (
                    <TouchableOpacity 
                      style={styles.patientItem} 
                      onPress={() => { setSelectedPaciente(item); setShowPacienteModal(false); }}
                    >
                      <Text style={styles.patientName}>{item.nombre}</Text>
                      <Ionicons name="add-circle-outline" size={20} color={COLORS.accent} />
                    </TouchableOpacity>
                  )}
                />
              )}
              <TouchableOpacity style={styles.closeModal} onPress={() => setShowPacienteModal(false)}>
                <Text style={styles.closeModalText}>Cerrar</Text>
              </TouchableOpacity>
            </View>
          </View>
        </Modal>

      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background, padding: 20 },
  label: { fontSize: 11, fontWeight: '800', color: COLORS.primary, marginBottom: 10, textTransform: 'uppercase', letterSpacing: 1.2 },
  selectBtn: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#FFF', padding: 16, borderRadius: 15, marginBottom: 20, shadowColor: '#000', shadowOpacity: 0.05, shadowRadius: 10, elevation: 2 },
  selectBtnText: { flex: 1, marginLeft: 12, fontSize: 16, color: COLORS.text, fontWeight: '500' },
  inlinePicker: { backgroundColor: '#FFF', borderRadius: 20, padding: 10, marginBottom: 20, borderWidth: 1, borderColor: '#F0F0F0' },
  doneBtn: { backgroundColor: COLORS.background, padding: 12, borderRadius: 10, alignItems: 'center', marginTop: 10 },
  doneText: { color: COLORS.accent, fontWeight: 'bold' },
  textAreaContainer: { backgroundColor: '#FFF', borderRadius: 15, padding: 15, minHeight: 120, marginBottom: 30, shadowColor: '#000', shadowOpacity: 0.05, shadowRadius: 10 },
  textArea: { fontSize: 16, color: COLORS.text, textAlignVertical: 'top' },
  submitBtn: { backgroundColor: COLORS.accent, padding: 20, borderRadius: 18, alignItems: 'center', shadowColor: COLORS.accent, shadowOpacity: 0.3, shadowRadius: 10, elevation: 5, marginBottom: 50 },
  submitBtnText: { color: '#FFF', fontSize: 18, fontWeight: 'bold' },
  // Estilos Modal
  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'flex-end' },
  modalContent: { backgroundColor: '#FFF', borderTopLeftRadius: 30, borderTopRightRadius: 30, padding: 25, height: '70%' },
  modalTitle: { fontSize: 20, fontWeight: 'bold', color: COLORS.primary, marginBottom: 20, textAlign: 'center' },
  patientItem: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 18, borderBottomWidth: 1, borderBottomColor: '#F0F0F0' },
  patientName: { fontSize: 16, color: COLORS.text },
  closeModal: { marginTop: 20, padding: 15, alignItems: 'center' },
  closeModalText: { color: 'red', fontWeight: 'bold' }
});

export default NuevaCitaScreen;