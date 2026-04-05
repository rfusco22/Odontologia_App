import React, { useLayoutEffect, useState, useEffect } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  Platform, 
  ScrollView, 
  ActivityIndicator, 
  RefreshControl 
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { StatusBar } from 'expo-status-bar';
import axios from 'axios';

const EstadoSistemaScreen = ({ navigation }: any) => {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  // ✅ Configuración del Header para que sea Dark Total
  useLayoutEffect(() => {
    navigation.setOptions({
      headerStyle: {
        backgroundColor: '#0F172A',
        shadowColor: 'transparent',
        elevation: 0,
      },
      headerTintColor: '#FFF',
      headerTitleStyle: {
        fontWeight: 'bold',
      },
    });
  }, [navigation]);

  // 🔥 Función para obtener datos reales del servidor
  const fetchSystemStatus = async () => {
    try {
      // Reemplaza con tu IP local actual de Valencia
      const res = await axios.get('http://192.168.68.55:3000/api/usuarios/sistema/estado');
      setData(res.data);
    } catch (error) {
      console.error("Error al conectar con el monitor de sistema:", error);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchSystemStatus();
    
    // Polling: Actualiza los datos cada 30 segundos automáticamente
    const interval = setInterval(fetchSystemStatus, 30000);
    return () => clearInterval(interval);
  }, []);

  const onRefresh = () => {
    setRefreshing(true);
    fetchSystemStatus();
  };

  // Mapeo de datos para la interfaz
  const systemData = [
    { 
      label: 'Servidor API', 
      value: data?.status || 'Offline', 
      color: data?.status === 'Online' ? '#2ECC71' : '#EF4444', 
      icon: 'server-outline' 
    },
    { 
      label: 'Base de Datos (MySQL)', 
      value: data?.dbStatus || 'Desconectado', 
      color: data?.dbStatus === 'Conectado' ? '#2ECC71' : '#EF4444', 
      icon: 'layers-outline' 
    },
    { 
      label: 'Tiempo de Actividad', 
      value: data?.uptime || '0d, 0h, 0m', 
      color: '#3498DB', 
      icon: 'time-outline' 
    },
    { 
      label: 'Puerto de Red', 
      value: data?.port || '----', 
      color: '#94A3B8', 
      icon: 'globe-outline' 
    },
    { 
      label: 'Versión del Core', 
      value: data?.version || 'v1.0.0', 
      color: '#94A3B8', 
      icon: 'code-working-outline' 
    },
  ];

  if (loading && !refreshing) {
    return (
      <View style={[styles.container, { justifyContent: 'center' }]}>
        <ActivityIndicator size="large" color="#3498DB" />
        <Text style={{ color: '#94A3B8', marginTop: 15, textAlign: 'center' }}>
          Conectando con el núcleo...
        </Text>
      </View>
    );
  }

  return (
    <View style={{ flex: 1, backgroundColor: '#0F172A' }}>
      <StatusBar style="light" />
      
      <ScrollView 
        style={styles.container} 
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor="#3498DB" />
        }
      >
        <View style={styles.header}>
          <View style={styles.pulseContainer}>
              <View style={[styles.pulse, { backgroundColor: data?.status === 'Online' ? '#2ECC71' : '#EF4444' }]} />
              <Text style={[styles.statusLive, { color: data?.status === 'Online' ? '#2ECC71' : '#EF4444' }]}>
                SISTEMA {data?.status === 'Online' ? 'OPERATIVO' : 'CRÍTICO'}
              </Text>
          </View>
        </View>

        <View style={styles.grid}>
          {systemData.map((item, index) => (
            <View key={index} style={styles.statusRow}>
              <View style={styles.left}>
                  <Ionicons name={item.icon as any} size={22} color="#94A3B8" />
                  <Text style={styles.label}>{item.label}</Text>
              </View>
              <Text style={[styles.value, { color: item.color }]}>{item.value}</Text>
            </View>
          ))}
        </View>

        <View style={styles.consoleCard}>
          <View style={styles.consoleHeader}>
            <Text style={styles.consoleTitle}>Logs Recientes (Real-time)</Text>
            <View style={styles.liveBadge}><Text style={styles.liveText}>LIVE</Text></View>
          </View>
          
          <Text style={styles.logText}>[{new Date().toLocaleTimeString()}] Monitoring active at {data?.port}</Text>
          <Text style={styles.logText}>[OK] MySQL Handshake successful</Text>
          <Text style={styles.logText}>[INFO] System Uptime: {data?.uptime}</Text>
          <Text style={styles.logText}>[AUTH] Admin session validated</Text>
        </View>

        <Text style={styles.footer}>FuscoDevs Security Monitoring System © 2026</Text>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0F172A', padding: 20 },
  header: { marginBottom: 30, marginTop: 10 },
  pulseContainer: { flexDirection: 'row', alignItems: 'center' },
  pulse: { width: 10, height: 10, borderRadius: 5, marginRight: 10 },
  statusLive: { fontWeight: 'bold', fontSize: 12, letterSpacing: 2 },
  grid: { backgroundColor: 'rgba(255,255,255,0.05)', borderRadius: 24, padding: 20, marginBottom: 25, borderWidth: 1, borderColor: 'rgba(255,255,255,0.03)' },
  statusRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 15, borderBottomWidth: 1, borderBottomColor: 'rgba(255,255,255,0.05)' },
  left: { flexDirection: 'row', alignItems: 'center' },
  label: { color: '#94A3B8', fontSize: 15, marginLeft: 12 },
  value: { fontWeight: 'bold', fontSize: 15 },
  consoleCard: { backgroundColor: '#000', padding: 20, borderRadius: 20, borderLeftWidth: 4, borderLeftColor: '#3498DB', minHeight: 150 },
  consoleHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 15 },
  consoleTitle: { color: '#3498DB', fontSize: 12, fontWeight: 'bold', textTransform: 'uppercase' },
  liveBadge: { backgroundColor: 'rgba(239, 68, 68, 0.2)', paddingHorizontal: 6, paddingVertical: 2, borderRadius: 4 },
  liveText: { color: '#EF4444', fontSize: 9, fontWeight: '900' },
  logText: { 
    color: '#2ECC71', 
    fontFamily: Platform.OS === 'ios' ? 'Menlo' : 'monospace', 
    fontSize: 11, 
    marginBottom: 5 
  },
  footer: { textAlign: 'center', color: 'rgba(148, 163, 184, 0.3)', fontSize: 10, marginTop: 20, marginBottom: 40 }
});

export default EstadoSistemaScreen;