import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const COLORS = {
  primary: '#2C3E50',
  accent: '#3498DB',
  background: '#F8F9F9',
  white: '#FFFFFF',
  text: '#34495E',
};

const CitaDetailScreen = ({ route, navigation }: any) => {
  const { cita } = route.params; // Recibimos la cita del Home

  return (
    <ScrollView style={styles.container}>
      {/* HEADER DE LA CITA */}
      <View style={styles.header}>
        <View style={styles.iconCircle}>
          <Ionicons name="calendar" size={40} color={COLORS.white} />
        </View>
        <Text style={styles.title}>Detalle de la Cita</Text>
        <View style={styles.statusBadge}>
          <Text style={styles.statusText}>{cita.estado?.toUpperCase() || 'PENDIENTE'}</Text>
        </View>
      </View>

      {/* TARJETA DE INFORMACIÓN */}
      <View style={styles.infoCard}>
        <DetailItem icon="person" label="Paciente" value={cita.paciente_nombre} />
        <DetailItem icon="time" label="Hora Programada" value={cita.hora} />
        <DetailItem icon="document-text" label="Motivo de Consulta" value={cita.motivo} />
      </View>

      {/* ACCIONES RÁPIDAS */}
      <View style={styles.actions}>
        <TouchableOpacity style={styles.mainBtn} onPress={() => navigation.goBack()}>
          <Text style={styles.mainBtnText}>Regresar al Inicio</Text>
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.outlineBtn}>
          <Text style={styles.outlineBtnText}>Cancelar Cita</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

// Componente pequeño para cada fila de detalle
const DetailItem = ({ icon, label, value }: any) => (
  <View style={styles.detailItem}>
    <Ionicons name={icon} size={24} color={COLORS.accent} />
    <View style={styles.detailTextContainer}>
      <Text style={styles.detailLabel}>{label}</Text>
      <Text style={styles.detailValue}>{value}</Text>
    </View>
  </View>
);

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  header: { alignItems: 'center', padding: 40, backgroundColor: COLORS.primary, borderBottomLeftRadius: 40, borderBottomRightRadius: 40 },
  iconCircle: { width: 80, height: 80, borderRadius: 40, backgroundColor: 'rgba(255,255,255,0.2)', justifyContent: 'center', alignItems: 'center', marginBottom: 15 },
  title: { fontSize: 24, fontWeight: 'bold', color: COLORS.white },
  statusBadge: { marginTop: 10, backgroundColor: '#27AE60', paddingHorizontal: 15, paddingVertical: 5, borderRadius: 20 },
  statusText: { color: COLORS.white, fontWeight: 'bold', fontSize: 12 },
  infoCard: { backgroundColor: COLORS.white, margin: 20, borderRadius: 25, padding: 25, shadowColor: '#000', shadowOpacity: 0.05, shadowRadius: 10, elevation: 5, marginTop: -30 },
  detailItem: { flexDirection: 'row', alignItems: 'center', marginBottom: 25 },
  detailTextContainer: { marginLeft: 15 },
  detailLabel: { fontSize: 12, color: '#95A5A6', textTransform: 'uppercase', letterSpacing: 1 },
  detailValue: { fontSize: 18, color: COLORS.text, fontWeight: '600', marginTop: 2 },
  actions: { padding: 20 },
  mainBtn: { backgroundColor: COLORS.accent, padding: 18, borderRadius: 15, alignItems: 'center', marginBottom: 15 },
  mainBtnText: { color: COLORS.white, fontWeight: 'bold', fontSize: 16 },
  outlineBtn: { padding: 15, alignItems: 'center' },
  outlineBtnText: { color: '#E74C3C', fontWeight: 'bold' }
});

export default CitaDetailScreen;