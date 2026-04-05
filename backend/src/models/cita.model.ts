export type EstadoCita = 'pendiente' | 'confirmada' | 'en_espera' | 'finalizada' | 'cancelada';

export interface Cita {
    id?: number;
    paciente_id: number;
    odontologo_id: number;
    fecha_hora: string | Date;
    motivo: string;
    estado: EstadoCita;
}

// Interfaz para la respuesta de la Agenda (cuando unes Citas con Pacientes)
export interface AgendaItem extends Cita {
    paciente_nombre: string;
    hora: string; // Formato HH:mm
}