import axios from 'axios';
import { API_URL } from '../constants/Config';

const apiInstance = axios.create({
  baseURL: API_URL,
  timeout: 10000, // 10 segundos antes de dar error de conexión
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
  },
});

// Interceptor para añadir el Token automáticamente en cada petición
apiInstance.interceptors.request.use(
  async (config) => {
    // Aquí podrías recuperar el token de AsyncStorage o SecureStore
    // const token = await AsyncStorage.getItem('userToken');
    // if (token) {
    //   config.headers.Authorization = `Bearer ${token}`;
    // }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

export default apiInstance;