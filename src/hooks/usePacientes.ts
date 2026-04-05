import { useState, useEffect } from 'react';
import axios from 'axios';

export const usePacientes = () => {
    const [pacientes, setPacientes] = useState([]);
    const [loading, setLoading] = useState(false);

    const getPacientes = async () => {
        setLoading(true);
        try {
            const response = await axios.get('http://192.168.1.XX:3000/api/pacientes');
            setPacientes(response.data);
        } catch (error) {
            console.error("Error al cargar pacientes", error);
        } finally {
            setLoading(false);
        }
    };

    const registrarPaciente = async (data: any) => {
        try {
            await axios.post('http://192.168.1.XX:3000/api/pacientes', data);
            return true;
        } catch (error) {
            console.error("Error al registrar", error);
            return false;
        }
    };

    return { pacientes, loading, getPacientes, registrarPaciente };
};