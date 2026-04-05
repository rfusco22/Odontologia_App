import React, { useState, useEffect } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  FlatList, 
  TouchableOpacity, 
  ActivityIndicator,
  Alert 
} from 'react-native';
import axios from 'axios';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useFocusEffect } from '@react-navigation/native';

// Interface para las citas de la agenda
interface AgendaItem {
  id: number;
  hora: string;
  paciente_nombre: string;
  motivo: string;
  estado: 'pendiente' | 'confirmada' | 'finalizada' | 'ausente';
}

const AgendaScreen = ({ navigation }: any) => {
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [items, setItems] = useState<AgendaItem[]>([]);
  const [loading, setLoading] = useState(false);
  const fechaHoy = "2026-04-03";

  const fetchAgenda = async (date: string) => {
    setLoading(true);
    try {
      // 1. Usamos 'res' en ambos lados
      // 2. Usamos 'date' (el parámetro) en lugar de la constante fija para que sea escalable
      const res = await axios.get(`http://192.168.68.55:3000/api/citas?fecha=${date}`);
      
      // 3. Verificamos que res.data sea un array antes de setearlo
      setItems(res.data || []); 
      
    } catch (error) {
      console.error("DETALLE DEL ERROR:", error);
      Alert.alert("Error", "No se pudo conectar con el servidor central");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAgenda(selectedDate);
  }, [selectedDate]);

  useFocusEffect(
    React.useCallback(() => {
      fetchCitas(); // Tu función que hace el GET a /api/citas/hoy
    }, [])
  );

  const renderItem = ({ item }: { item: AgendaItem }) => (
    <View style={styles.itemContainer}>
      <View style={styles.timeColumn}>
        <Text style={styles.timeText}>{item.hora}</Text>
        <View style={[styles.dot, { backgroundColor: getStatusColor(item.estado) }]} />
      </View>
      
      <TouchableOpacity 
        style={styles.contentCard}
        onPress={() => navigation.navigate('Detalle', { pacienteId: item.id })}
      >
        <Text style={styles.pacienteName}>{item.paciente_nombre}</Text>
        <Text style={styles.motivoText}>{item.motivo}</Text>
        <View style={[styles.badge, { backgroundColor: getStatusColor(item.estado) + '20' }]}>
          <Text style={[styles.badgeText, { color: getStatusColor(item.estado) }]}>
            {item.estado.toUpperCase()}
          </Text>
        </View>
      </TouchableOpacity>
    </View>
  );

  const getStatusColor = (estado: string) => {
    switch (estado) {
      case 'confirmada': return '#2ecc71';
      case 'pendiente': return '#f1c40f';
      case 'finalizada': return '#3498db';
      case 'ausente': return '#e74c3c';
      default: return '#bdc3c7';
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.calendarStrip}>
        <Text style={styles.dateTitle}>Agenda: {selectedDate}</Text>
        {/* Aquí podrías integrar react-native-calendars para un selector real */}
      </View>

      {loading ? (
        <ActivityIndicator size="large" color="#3498db" style={{ marginTop: 50 }} />
      ) : (
        <FlatList
          data={items}
          renderItem={renderItem}
          keyExtractor={(item) => item.id.toString()}
          contentContainerStyle={{ padding: 20 }}
          ListEmptyComponent={
            <Text style={styles.emptyText}>No hay citas programadas para esta fecha.</Text>
          }
        />
      )}

      <TouchableOpacity 
        style={styles.addButton}
        onPress={() => navigation.navigate('NuevaCita')} // <--- Debe coincidir letra por letra
      >
        <Text style={styles.addButtonText}>Agendar Nueva Cita</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  calendarStrip: { padding: 20, borderBottomWidth: 1, borderBottomColor: '#eee' },
  dateTitle: { fontSize: 18, fontWeight: 'bold', color: '#2c3e50' },
  itemContainer: { flexDirection: 'row', marginBottom: 20 },
  timeColumn: { width: 60, alignItems: 'center', paddingTop: 5 },
  timeText: { fontSize: 14, fontWeight: 'bold', color: '#7f8c8d' },
  dot: { width: 10, height: 10, borderRadius: 5, marginTop: 10 },
  contentCard: { 
    flex: 1, 
    backgroundColor: '#f8f9fa', 
    borderRadius: 12, 
    padding: 15, 
    marginLeft: 10,
    borderLeftWidth: 4,
    borderLeftColor: '#3498db'
  },
  pacienteName: { fontSize: 16, fontWeight: 'bold', color: '#2c3e50' },
  motivoText: { fontSize: 14, color: '#95a5a6', marginVertical: 5 },
  badge: { alignSelf: 'flex-start', paddingHorizontal: 8, paddingVertical: 4, borderRadius: 4, marginTop: 5 },
  badgeText: { fontSize: 10, fontWeight: 'bold' },
  emptyText: { textAlign: 'center', marginTop: 100, color: '#bdc3c7' },
  addButton: { 
    margin: 20, 
    backgroundColor: '#3498db', 
    padding: 15, 
    borderRadius: 10, 
    alignItems: 'center' 
  },
  addButtonText: { color: '#fff', fontWeight: 'bold', fontSize: 16 }
});

export default AgendaScreen;