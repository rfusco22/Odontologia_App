import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RouteProp } from '@react-navigation/native';

export type RootStackParamList = {
  Login: undefined;
  Home: undefined;
  Agenda: { fecha?: string };
  PacienteDetail: { pacienteId: number; nombre: string };
  Odontograma: { pacienteId: number; nombre: string };
  AddPaciente: undefined;
  NuevaCita: { pacienteId?: number };
};

// Helpers para usar en los componentes
export type NavigationProp = NativeStackNavigationProp<RootStackParamList>;