export interface Paciente {
  id: number;
  nombre: string;
  cedula: string;
  telefono: string;
  fecha_nacimiento: string;
  antecedentes_medicos: string;
  fecha_registro?: string;
}

export interface NuevoPacienteDTO {
  nombre: string;
  cedula: string;
  telefono: string;
  fecha_nacimiento: string;
  antecedentes_medicos: string;
}