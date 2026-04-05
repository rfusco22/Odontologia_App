import { useState } from 'react';
import axios from 'axios';
import { Alert } from 'react-native';

export const useAuth = () => {
    const [loading, setLoading] = useState(false);

    const login = async (email: string, pass: string) => {
        setLoading(true);
        try {
            // RECUERDA: Cambia la IP por la de tu PC en la red local
            const response = await axios.post('http://192.168.1.XX:3000/api/auth/login', {
                email,
                password: pass
            });
            return response.data; // Retorna { token, user }
        } catch (error) {
            Alert.alert("Error de Acceso", "Correo o contraseña incorrectos");
            return null;
        } finally {
            setLoading(false);
        }
    };

    return { login, loading };
};