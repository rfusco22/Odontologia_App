import { useState } from 'react';
import axios from 'axios';
import { Alert } from 'react-native';

export const useOdontograma = (pacienteId: number) => {
    const [dientes, setDientes] = useState<any>({});
    const [saving, setSaving] = useState(false);

    // Cargar datos actuales desde MySQL
    const cargarOdontograma = async () => {
        try {
            const res = await axios.get(`http://192.168.1.XX:3000/api/odontograma/${pacienteId}`);
            // Convertimos el array de la BD a un objeto para el estado de React
            const mapa: any = {};
            res.data.forEach((d: any) => {
                mapa[d.diente_numero] = d.estado;
            });
            setDientes(mapa);
        } catch (error) {
            console.error("Error cargando odontograma", error);
        }
    };

    // Guardar cambios en MySQL
    const guardarCambios = async (nuevoMapa: any) => {
        setSaving(true);
        try {
            // Transformamos el objeto a el array que espera tu controlador
            const dientesArray = Object.keys(nuevoMapa).map(num => ({
                numero: parseInt(num),
                estado: nuevoMapa[num],
                notas: ''
            }));

            await axios.post('http://192.168.1.XX:3000/api/odontograma/guardar', {
                paciente_id: pacienteId,
                dientes: dientesArray
            });
            Alert.alert("Éxito", "Odontograma sincronizado");
        } catch (error) {
            Alert.alert("Error", "No se pudo guardar en la base de datos");
        } finally {
            setSaving(false);
        }
    };

    return { dientes, setDientes, guardarCambios, cargarOdontograma, saving };
};