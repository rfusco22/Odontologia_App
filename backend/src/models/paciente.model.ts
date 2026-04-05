export interface Paciente {
    id?: number;
    nombre: string;
    cedula: string;
    telefono: string;
    fecha_nacimiento: string | Date;
    antecedentes_medicos: string;
    fecha_registro?: Date;
}