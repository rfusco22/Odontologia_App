import React, { useEffect } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import * as Notifications from 'expo-notifications';
import axios from 'axios';

// --- STORES Y NAVEGACIÓN ---
import { useAuthStore } from './src/store/useAuthStore'; 
import TabNavigator from './src/navigation/TabNavigator';
import { RootStackParamList } from './src/types';

// --- TODAS TUS PANTALLAS (SCREENS) ---
import LoginScreen from './src/screens/LoginScreen';
import PacienteDetailScreen from './src/screens/PacienteDetailScreen';
import OdontogramaScreen from './src/screens/OdontogramaScreen';
import AddPaciente from './src/screens/AddPaciente'; 
import NuevaCitaScreen from './src/screens/NuevaCitaScreen'; 
import CitaDetailScreen from './src/screens/CitaDetailScreen';
import AdminUsersScreen from './src/screens/AdminUsersScreen';
import MisDatosScreen from './src/screens/MisDatosScreen'; 
import SeguridadScreen from './src/screens/SeguridadScreen';
import EstadoSistemaScreen from './src/screens/EstadoSistemaScreen';
import NotificacionesScreen from './src/screens/NotificacionesScreen';

const Stack = createNativeStackNavigator<RootStackParamList>();

// Configuración de notificaciones (importante para que se vean arriba)
Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
  }),
});

export default function App() {
  const token = useAuthStore((state) => state.token);
  const user = useAuthStore((state) => state.user);

  useEffect(() => {
    // 🔔 Solo intentamos registrar si el usuario está logueado
    if (token && user?.id) { 
      registerForPushNotifications();
    }
  }, [token, user]);

  async function registerForPushNotifications() {
    console.log("1️⃣ Intentando registrar...");

    try {
      // 1. Pedir permisos (Request en lugar de solo Get)
      const { status: existingStatus } = await Notifications.getPermissionsAsync();
      let finalStatus = existingStatus;
      
      if (existingStatus !== 'granted') {
        const { status } = await Notifications.requestPermissionsAsync();
        finalStatus = status;
      }

      if (finalStatus !== 'granted') {
        console.log("❌ Permisos denegados. No se puede obtener el Token.");
        return;
      }

      console.log("2️⃣ ✅ PERMISOS CONCEDIDOS!");

      // 2. Obtener el Token (Asegúrate de estar logueado con 'npx expo login' en la Mac)
      const tokenData = await Notifications.getExpoPushTokenAsync({
        projectId: "8daaccc7-b7e2-4af8-96d3-75688f88b3c8" 
      });
      
      const expoToken = tokenData.data;
      console.log("3️⃣ ✅ MI TOKEN ES:", expoToken); 

      // 3. Sincronizar con tu Backend en Valencia
      await axios.post('http://192.168.68.55:3000/api/usuarios/update-push-token', {
        userId: user?.id || 4, // Usamos el ID del user logueado o el 4 por defecto
        token: expoToken
      });
      
      console.log("4️⃣ 🚀 Token guardado en MySQL con éxito");

    } catch (e: any) {
      console.log("❌ Error en Notificaciones:", e.message);
    }
  }

  return (
    <SafeAreaProvider>
      <NavigationContainer>
        <Stack.Navigator screenOptions={{ headerShown: false }}>
          {!token ? (
            <Stack.Screen name="Login" component={LoginScreen} />
          ) : (
            <>
              {/* Navegación Principal con Tabs */}
              <Stack.Screen name="Root" component={TabNavigator} />
              
              {/* Pantallas de Detalle y Gestión */}
              <Stack.Screen name="PacienteDetail" component={PacienteDetailScreen} options={{ headerShown: true, title: 'Detalle del Paciente', headerBackTitle: 'Volver' }} />
              <Stack.Screen name="AddPaciente" component={AddPaciente} options={{ headerShown: true, title: 'Nuevo Paciente' }} />
              <Stack.Screen name="Odontograma" component={OdontogramaScreen} options={{ headerShown: true, title: 'Odontograma Clínico', headerBackTitle: 'Volver' }} />
              <Stack.Screen name="NuevaCita" component={NuevaCitaScreen} options={{ headerShown: true, title: 'Agendar Cita' }} />
              <Stack.Screen name="CitaDetail" component={CitaDetailScreen} options={{ headerShown: true, title: 'Detalles de Cita', headerBackTitle: 'Volver' }} />
              <Stack.Screen name="Personal" component={AdminUsersScreen} options={{ headerShown: true, title: 'Gestión de Personal', headerBackTitle: 'Volver' }} />
              <Stack.Screen name="MisDatos" component={MisDatosScreen} options={{ headerShown: true, title: 'Mis Datos', headerBackTitle: 'Volver' }} />
              <Stack.Screen name="Seguridad" component={SeguridadScreen} options={{ headerShown: true, title: 'Seguridad', headerBackTitle: 'Volver' }} />
              <Stack.Screen name="EstadoSistema" component={EstadoSistemaScreen} options={{ headerShown: true, title: 'Estado del Sistema', headerBackTitle: 'Volver' }} />
              <Stack.Screen name="Notificaciones" component={NotificacionesScreen} options={{ title: 'Centro de Mensajes' }} />
            </>
          )}
        </Stack.Navigator>
      </NavigationContainer>
      <StatusBar style="auto" />
    </SafeAreaProvider>
  );
}