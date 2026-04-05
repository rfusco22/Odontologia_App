import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';

interface Usuario {
  id: number;
  nombre: string;
  rol: string;
}

interface AuthState {
  token: string | null;
  user: any | null; // Puedes definir una interfaz mejor luego
  setAuth: (token: string, user: Usuario) => void;
  setToken: (token: string | null) => void;
  logout: () => void;
  setUser: (user: any | null) => void; // <--- ESTA ES LA QUE FALTA
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      token: null,
      user: null,
      setAuth: (token, user) => set({ token, user }),
      logout: () => set({ token: null, user: null }),
      setToken: (token: string) => set({ token }), 
      setUser: (user) => set({ user }),
    }),
    {
      name: 'auth-storage', // Nombre único para el almacenamiento
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);