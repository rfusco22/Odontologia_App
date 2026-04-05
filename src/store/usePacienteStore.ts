import { create } from 'zustand';

interface PacienteData {
  id: number;
  nombre: string;
  cedula: string;
}

interface PacienteState {
  pacienteActual: PacienteData | null;
  setPacienteActual: (paciente: PacienteData) => void;
  clearPaciente: () => void;
}

export const usePacienteStore = create<PacienteState>((set) => ({
  pacienteActual: null,
  setPacienteActual: (paciente) => set({ pacienteActual: paciente }),
  clearPaciente: () => set({ pacienteActual: null }),
}));