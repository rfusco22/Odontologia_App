import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import { useAuthStore } from '../store/useAuthStore';

// Importa tus pantallas
import HomeScreen from '../screens/HomeScreen';
import PacientesScreen from '../screens/PacientesScreen';
import OdontogramaScreen from '../screens/OdontogramaScreen';
import PerfilScreen from '../screens/PerfilScreen';
import AdminUsersScreen from '../screens/AdminUsersScreen'; // 👈 Tu nueva pantalla

const Tab = createBottomTabNavigator();

const TabNavigator = () => {
  const { user } = useAuthStore();

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused, color, size }) => {
          let iconName: any;

          // Configuración de iconos dinámica
          if (route.name === 'Inicio') {
            iconName = focused ? 'home' : 'home-outline';
          } else if (route.name === 'Pacientes') {
            iconName = focused ? 'people' : 'people-outline';
          } else if (route.name === 'Odontograma') {
            iconName = focused ? 'medical' : 'medical-outline'; 
          } else if (route.name === 'Personal') {
            iconName = focused ? 'settings' : 'settings-outline'; // Icono para Admin
          } else if (route.name === 'Perfil') {
            iconName = focused ? 'person' : 'person-outline';
          }

          return <Ionicons name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: '#3498db',
        tabBarInactiveTintColor: 'gray',
        tabBarStyle: { 
            paddingBottom: 8, 
            height: 65, 
            backgroundColor: '#fff', 
            borderTopWidth: 0,
            shadowColor: '#000',
            shadowOffset: { width: 0, height: -2 },
            shadowOpacity: 0.08,
            shadowRadius: 10,
            elevation: 15,
        },
        headerShown: false,
      })}
    >
      {/* 1. Inicio siempre visible para todos */}
      <Tab.Screen name="Inicio" component={HomeScreen} />

      {/* 2. Pacientes: Solo para Odontólogo y Recepción */}
      {(user?.rol === 'odontologo' || user?.rol === 'recepcion') && (
        <Tab.Screen name="Pacientes" component={PacientesScreen} />
      )}

      {/* 3. Odontograma: EXCLUSIVO para el Doctor */}
      {user?.rol === 'odontologo' && (
        <Tab.Screen name="Odontograma" component={OdontogramaScreen} />
      )}

      {/* 4. 🔑 GESTIÓN DE USUARIOS: EXCLUSIVO para el Admin */}
      {user?.rol === 'admin' && (
        <Tab.Screen 
          name="Personal" 
          component={AdminUsersScreen} 
          options={{ title: 'Personal' }}
        />
      )}

      {/* 5. Perfil siempre visible para todos */}
      <Tab.Screen name="Perfil" component={PerfilScreen} />
      
    </Tab.Navigator>
  );
};

export default TabNavigator;