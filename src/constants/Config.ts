// Cambia esta IP por la de tu computadora en la red WiFi de tu casa/consultorio
const BASE_IP = '192.168.68.55'; 
const PORT = '3000';

export const API_URL = `http://${BASE_IP}:${PORT}/api`;

export const ENDPOINTS = {
  login: `${API_URL}/auth/login`,
  pacientes: `${API_URL}/pacientes`,
  agenda: `${API_URL}/citas/agenda`,
  odontograma: `${API_URL}/odontograma`,
};