import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import { NavigationContainer } from '@react-navigation/native';
import HomeScreen from '../screens/HomeScreen';
import PacienteDetailScreen from '../screens/PacienteDetailScreen';

const Stack = createStackNavigator();

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Home">
        <Stack.Screen name="Home" component={HomeScreen} options={{ title: 'Mi Consultorio' }} />
        <Stack.Screen name="Detalle" component={PacienteDetailScreen} options={{ title: 'Ficha del Paciente' }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}