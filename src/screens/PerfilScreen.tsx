import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Alert, ScrollView } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useAuthStore } from '../store/useAuthStore';
import { Ionicons } from '@expo/vector-icons';
import { View as MotiView } from 'moti';

// --- COMPONENTE AUXILIAR PARA CADA BOTÓN ---
const MenuButton = ({ icon, label, value, color, onPress, isLast, iconColor }: any) => (
  <TouchableOpacity
    style={[styles.menuButton, isLast && styles.menuButtonLast]}
    onPress={onPress}
    activeOpacity={0.7}
  >
    <View style={styles.menuLeft}>
      <View style={[styles.iconBox, { backgroundColor: iconColor ? `${iconColor}15` : '#F1F5F9' }]}>
        <Ionicons name={icon} size={20} color={iconColor || "#475569"} />
      </View>
      <Text style={[styles.menuText, { color: iconColor || '#334155' }]}>{label}</Text>
    </View>
    <View style={styles.menuRight}>
      {value && <Text style={[styles.menuValue, { color: color || '#64748B' }]}>{value}</Text>}
      <Ionicons name="chevron-forward" size={16} color="#CBD5E1" style={{ marginLeft: 8 }} />
    </View>
  </TouchableOpacity>
);

// ✅ AGREGAMOS { navigation } AQUÍ PARA QUE FUNCIONEN LOS onPress
const PerfilScreen = ({ navigation }: any) => {
  const logout = useAuthStore((state) => state.logout);
  const user = useAuthStore((state) => state.user);
  const insets = useSafeAreaInsets();

  const getRoleData = () => {
    switch (user?.rol) {
      case 'admin':
        return { label: 'Administrador General', color: '#1E293B', icon: 'shield-half' };
      case 'odontologo':
        return { label: 'Odontólogo Especialista', color: '#3498DB', icon: 'medical' };
      case 'recepcion':
        return { label: 'Personal de Recepción', color: '#2ECC71', icon: 'calendar' };
      default:
        return { label: 'Usuario de la Clínica', color: '#94A3B8', icon: 'person' };
    }
  };

  const roleInfo = getRoleData();

  const handleLogout = () => {
    Alert.alert("Cerrar Sesión", "¿Deseas salir de FuscoDevs Dental?", [
      { text: "Cancelar", style: "cancel" },
      { text: "Salir", onPress: logout, style: "destructive" }
    ]);
  };

  return (
    <View style={styles.container}>
      <StatusBar style="light" />

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        <View style={[styles.header, { backgroundColor: roleInfo.color, paddingTop: insets.top + 20 }]}>
          <MotiView from={{ scale: 0.5, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} style={styles.profilePic}>
            <Ionicons name={roleInfo.icon as any} size={55} color="#fff" />
          </MotiView>
          <Text style={styles.userName}>{user?.nombre || 'Cargando...'}</Text>
          <Text style={styles.userRoleText}>{roleInfo.label}</Text>
          <Text style={styles.userEmail}>{user?.email}</Text>
        </View>

        <View style={styles.content}>
          <Text style={styles.sectionTitle}>Mi Cuenta</Text>
          <View style={styles.moduleCard}>
            <MenuButton 
              icon="person-outline" 
              label="Mis Datos Personales" 
              onPress={() => navigation.navigate('MisDatos')} 
            />
            <MenuButton 
              icon="shield-checkmark-outline" 
              label="Seguridad y Contraseña" 
              isLast={true} 
              onPress={() => navigation.navigate('Seguridad')}
            />
          </View>

          {/* 🔥 SECCIÓN: HERRAMIENTAS DE COMUNICACIÓN (Admin y Odontólogo) */}
          {(user?.rol === 'admin' || user?.rol === 'odontologo') && (
            <>
              <Text style={[styles.sectionTitle, { marginTop: 25 }]}>Comunicación</Text>
              <View style={styles.moduleCard}>
                <MenuButton 
                  icon="notifications-outline" 
                  label="Enviar Notificaciones Push" 
                  iconColor="#3498DB" // Color azul para destacar
                  isLast={true}
                  onPress={() => navigation.navigate('Notificaciones')} 
                />
              </View>
            </>
          )}

          {user?.rol === 'admin' && (
            <>
              <Text style={[styles.sectionTitle, { marginTop: 25 }]}>Panel de Control Maestro</Text>
              <View style={styles.moduleCard}>
                <MenuButton 
                  icon="server-outline" 
                  label="Estado del Sistema" 
                  value="Online" 
                  color="#2ECC71" 
                  onPress={() => navigation.navigate('EstadoSistema')}
                />
                <MenuButton 
                  icon="cloud-upload-outline" 
                  label="Respaldo de DB (MySQL)" 
                  onPress={() => Alert.alert("Backup", "Iniciando respaldo en la nube...")}
                />
                <MenuButton 
                  icon="color-palette-outline" 
                  label="Personalización Global" 
                  isLast={true} 
                  onPress={() => Alert.alert("FuscoDevs", "Módulo de personalización próximamente")}
                />
              </View>
            </>
          )}

          <Text style={[styles.sectionTitle, { marginTop: 25 }]}>Aplicación</Text>
          <View style={styles.moduleCard}>
            <MenuButton 
              icon="help-circle-outline" 
              label="Centro de Ayuda" 
              onPress={() => Alert.alert("Soporte", "Abriendo centro de ayuda...")}
            />
            <MenuButton 
              icon="bug-outline" 
              label="Reportar un Problema" 
              onPress={() => Alert.alert("Reporte", "Enviando log de errores a FuscoDevs...")}
            />
            <MenuButton
              icon="log-out-outline"
              label="Cerrar Sesión"
              isLast={true}
              iconColor="#EF4444"
              onPress={handleLogout}
            />
          </View>

          <Text style={styles.footerText}>DentalApp v0.1 • Desarrollado por FuscoDevs</Text>
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8FAFC' },
  scrollContent: { paddingBottom: 30 },
  header: {
    paddingBottom: 40,
    alignItems: 'center',
    borderBottomLeftRadius: 40, borderBottomRightRadius: 40,
    elevation: 15, shadowColor: "#000", shadowOpacity: 0.15, shadowRadius: 20
  },
  profilePic: { width: 100, height: 100, borderRadius: 50, backgroundColor: 'rgba(255,255,255,0.2)', justifyContent: 'center', alignItems: 'center', marginBottom: 15, borderWidth: 1, borderColor: 'rgba(255,255,255,0.3)' },
  userName: { color: '#fff', fontSize: 24, fontWeight: 'bold' },
  userRoleText: { color: 'rgba(255,255,255,0.8)', fontSize: 13, fontWeight: '700', marginTop: 4, textTransform: 'uppercase', letterSpacing: 1.5 },
  userEmail: { color: 'rgba(255,255,255,0.5)', fontSize: 13, marginTop: 8 },
  content: { paddingHorizontal: 20, marginTop: 25 },
  sectionTitle: { fontSize: 12, fontWeight: '800', color: '#94A3B8', textTransform: 'uppercase', letterSpacing: 1.5, marginBottom: 10, marginLeft: 10 },
  moduleCard: {
    backgroundColor: '#FFF',
    borderRadius: 24,
    paddingHorizontal: 15,
    elevation: 4,
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 15,
    shadowOffset: { width: 0, height: 5 },
    borderWidth: 1,
    borderColor: '#F1F5F9'
  },
  menuButton: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    paddingVertical: 16, borderBottomWidth: 1, borderBottomColor: '#F1F5F9'
  },
  menuButtonLast: { borderBottomWidth: 0 },
  menuLeft: { flexDirection: 'row', alignItems: 'center' },
  iconBox: { width: 40, height: 40, borderRadius: 12, justifyContent: 'center', alignItems: 'center' },
  menuText: { marginLeft: 14, fontSize: 16, color: '#334155', fontWeight: '600' },
  menuRight: { flexDirection: 'row', alignItems: 'center' },
  menuValue: { fontSize: 14, fontWeight: 'bold' },
  footerText: { textAlign: 'center', color: '#94A3B8', fontSize: 11, marginBottom: 20, marginTop: 30 },
});

export default PerfilScreen;