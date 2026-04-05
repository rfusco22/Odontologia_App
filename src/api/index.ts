import api from './axiosConfig';

// --- Módulo de Autenticación ---
export const authApi = {
  login: (credentials: any) => api.post('/auth/login', credentials),
};

// --- Módulo de Pacientes ---
export const pacienteApi = {
  getTodos: () => api.get('/pacientes'),
  getById: (id: number) => api.get(`/pacientes/${id}`),
  crear: (data: any) => api.post('/pacientes', data),
};

// --- Módulo de Citas ---
export const citaApi = {
  getAgenda: (fecha: string) => api.get(`/citas/agenda?fecha=${fecha}`),
  actualizarEstado: (id: number, estado: string) => api.put(`/citas/${id}/estado`, { estado }),
};

// --- Módulo de Odontograma ---
export const odontogramaApi = {
  getPorPaciente: (id: number) => api.get(`/odontograma/${id}`),
  guardar: (data: any) => api.post('/odontograma/guardar', data),
};