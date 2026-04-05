export type EstadoDiente = 'sano' | 'caries' | 'tratado' | 'ausente';

export interface Diente {
    id?: number;
    paciente_id: number;
    diente_numero: number; // 1 al 32
    estado: EstadoDiente;
    notas?: string;
    fecha_actualizacion?: Date;
}

// Lo que esperas recibir en el Body del POST al guardar
export interface OdontogramaRequest {
    paciente_id: number;
    dientes: Array<{
        numero: number;
        estado: EstadoDiente;
        notas?: string;
    }>;
}