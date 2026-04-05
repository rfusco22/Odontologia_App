import React, { useEffect, useState } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  FlatList, 
  RefreshControl, 
  TouchableOpacity, 
  ScrollView, 
  ActivityIndicator 
} from 'react-native';
import { View as MotiView } from 'moti';
import axios from 'axios';
import { useAuthStore } from '../store/useAuthStore';
import { Ionicons } from '@expo/vector-icons';

// --- COMPONENTE MINI PARA LAS CARDS DE ADMIN ---
const StatCard = ({ title, value, icon, color }: any) => (
    <MotiView 
        from={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        style={[styles.statCard, { borderLeftColor: color }]}
    >
        <Ionicons name={icon} size={24} color={color} />
        <Text style={styles.statValue}>{value}</Text>
        <Text style={styles.statLabel}>{title}</Text>
    </MotiView>
);

const HomeScreen = ({ navigation }: any) => {
  const { user } = useAuthStore();
  const [citas, setCitas] = useState([]);
  const [stats, setStats] = useState({ totalUsuarios: 0, totalCitasSemana: 0 });
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  // 🔥 FUNCIÓN DE CARGA UNIFICADA (CORREGIDA)
  const fetchData = async () => {
    try {
      if (user?.rol === 'admin') {
        const res = await axios.get('http://192.168.68.55:3000/api/usuarios/stats/summary');
        setStats(res.data);
      } else {
        // 🔍 TIP: Asegúrate de que esta URL devuelva citas basándose en la fecha del servidor
        const res = await axios.get('http://192.168.68.55:3000/api/citas/hoy');
        setCitas(res.data);
      }
    } catch (error) {
      console.error("Error al cargar datos en Home:", error);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => { 
    fetchData();
  }, []);

  const onRefresh = () => {
    setRefreshing(true);
    fetchData();
  };

  // ✅ Función para obtener la fecha actual formateada
  const getFechaHoy = () => {
    const hoy = new Date();
    const dia = String(hoy.getDate()).padStart(2, '0');
    const mes = String(hoy.getMonth() + 1).padStart(2, '0');
    const anio = hoy.getFullYear();
    return `${dia}/${mes}/${anio}`;
  };

  // --- VISTA PARA ODONTÓLOGO / RECEPCIÓN ---
  const renderStaffView = () => (
    <FlatList
      // ✅ ACTUALIZADO: Título con fecha dinámica
      ListHeaderComponent={
        <Text style={styles.sectionTitle}>
            Citas de hoy {getFechaHoy()}
        </Text>
      }
      data={citas}
      keyExtractor={(item: any) => item.id.toString()}
      refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor="#3498DB" />}
      ListEmptyComponent={
        <View style={styles.emptyContainer}>
            <Ionicons name="calendar-outline" size={50} color="#CBD5E1" />
            <Text style={styles.emptyText}>No hay citas para hoy</Text>
        </View>
      }
      renderItem={({ item, index }) => (
        <TouchableOpacity 
            activeOpacity={0.7} 
            onPress={() => navigation.navigate('CitaDetail', { cita: item })}
        >
          <MotiView 
            from={{ opacity: 0, scale: 0.9 }} 
            animate={{ opacity: 1, scale: 1 }} 
            transition={{ delay: index * 100 }} 
            style={styles.card}
          >
            <View style={styles.timeBadge}>
                <Text style={styles.timeText}>{item.hora || '--:--'}</Text>
            </View>
            <View style={styles.info}>
              <Text style={styles.patientName}>{item.paciente_nombre}</Text>
              <Text style={styles.reason} numberOfLines={1}>📌 {item.motivo || "Consulta general"}</Text>
            </View>
            <View style={styles.statusDot} />
          </MotiView>
        </TouchableOpacity>
      )}
    />
  );

  // --- VISTA PARA ADMINISTRADOR (DASHBOARD) ---
  const renderAdminView = () => (
    <ScrollView 
        style={styles.adminContainer}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
    >
      <Text style={styles.sectionTitle}>Estado de la Clínica</Text>
      
      <View style={styles.statsRow}>
        <StatCard 
          title="Personal" 
          value={stats.totalUsuarios.toString()} 
          icon="people" 
          color="#3498DB" 
        />
        <StatCard 
          title="Citas/Sem" 
          value={stats.totalCitasSemana.toString()} 
          icon="calendar" 
          color="#2ECC71" 
        />
      </View>

      <Text style={styles.sectionTitle}>Acceso Rápido</Text>

      <TouchableOpacity 
        style={styles.adminAction} 
        onPress={() => navigation.navigate('Personal')}
      >
        <View style={[styles.iconCircle, { backgroundColor: '#E0F2FF' }]}>
          <Ionicons name="shield-checkmark" size={24} color="#0077B6" />
        </View>
        <View style={styles.actionText}>
          <Text style={styles.actionTitle}>Gestión de Personal</Text>
          <Text style={styles.actionSub}>Control de roles y accesos</Text>
        </View>
        <Ionicons name="chevron-forward" size={20} color="#CBD5E1" />
      </TouchableOpacity>

      <TouchableOpacity style={styles.adminAction} onPress={() => {}}>
        <View style={[styles.iconCircle, { backgroundColor: '#F0FFF4' }]}>
          <Ionicons name="analytics" size={24} color="#276749" />
        </View>
        <View style={styles.actionText}>
          <Text style={styles.actionTitle}>Reportes e Ingresos</Text>
          <Text style={styles.actionSub}>Ver rendimiento financiero</Text>
        </View>
        <Ionicons name="chevron-forward" size={20} color="#CBD5E1" />
      </TouchableOpacity>
    </ScrollView>
  );

  if (loading && !refreshing) {
      return (
          <View style={[styles.container, { justifyContent: 'center' }]}>
              <ActivityIndicator size="large" color="#3498DB" />
          </View>
      );
  }

  return (
    <View style={styles.container}>
      <MotiView 
        from={{ opacity: 0, translateY: -20 }} 
        animate={{ opacity: 1, translateY: 0 }} 
        style={styles.header}
      >
        <Text style={styles.welcome}>
          {user?.rol === 'admin' ? 'Panel Administrativo' : user?.rol === 'odontologo' ? 'Hola, Dr.' : 'Hola, Bienvenido'}
        </Text>
        <Text style={styles.name}>{user?.nombre || 'Usuario'}</Text>
      </MotiView>

      {user?.rol === 'admin' ? renderAdminView() : renderStaffView()}
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FBFDFF', paddingTop: 60 },
  header: { paddingHorizontal: 25, marginBottom: 20 },
  welcome: { fontSize: 13, color: '#94A3B8', fontWeight: '800', textTransform: 'uppercase', letterSpacing: 1.2 },
  name: { fontSize: 28, color: '#1E293B', fontWeight: 'bold', marginTop: 2 },
  sectionTitle: { fontSize: 18, fontWeight: '700', color: '#334155', marginHorizontal: 25, marginBottom: 15, marginTop: 15 },
  card: { backgroundColor: '#FFF', marginHorizontal: 20, marginBottom: 12, padding: 15, borderRadius: 20, flexDirection: 'row', alignItems: 'center', elevation: 4, shadowColor: '#2B3A67', shadowOpacity: 0.08, shadowRadius: 10 },
  timeBadge: { backgroundColor: '#E0F2FF', padding: 10, borderRadius: 14 },
  timeText: { color: '#0077B6', fontWeight: 'bold', fontSize: 13 },
  info: { marginLeft: 15, flex: 1 },
  patientName: { fontSize: 17, fontWeight: '700', color: '#1A202C' },
  reason: { fontSize: 14, color: '#718096', marginTop: 3 },
  statusDot: { width: 8, height: 8, borderRadius: 4, backgroundColor: '#3498DB', marginLeft: 10 },
  emptyContainer: { alignItems: 'center', marginTop: 60 },
  emptyText: { color: '#94A3B8', marginTop: 10, fontSize: 16 },
  adminContainer: { flex: 1, paddingHorizontal: 5 },
  statsRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 25, paddingHorizontal: 20 },
  statCard: { backgroundColor: '#FFF', width: '47%', padding: 20, borderRadius: 24, borderLeftWidth: 6, elevation: 4, shadowColor: '#000', shadowOpacity: 0.05, shadowRadius: 15 },
  statValue: { fontSize: 26, fontWeight: 'bold', color: '#1E293B', marginTop: 8 },
  statLabel: { fontSize: 11, color: '#64748B', fontWeight: '700', textTransform: 'uppercase' },
  adminAction: { backgroundColor: '#FFF', padding: 18, borderRadius: 22, flexDirection: 'row', alignItems: 'center', marginBottom: 15, marginHorizontal: 20, borderWidth: 1, borderColor: '#F1F5F9', elevation: 2 },
  iconCircle: { width: 52, height: 52, borderRadius: 16, justifyContent: 'center', alignItems: 'center' },
  actionText: { flex: 1, marginLeft: 15 },
  actionTitle: { fontSize: 16, fontWeight: 'bold', color: '#1E293B' },
  actionSub: { fontSize: 12, color: '#94A3B8', marginTop: 2 },
});

export default HomeScreen;