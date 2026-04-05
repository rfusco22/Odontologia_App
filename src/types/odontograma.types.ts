export type EstadoDiente = 'sano' | 'caries' | 'tratado' | 'ausente';

export interface DienteData {
  diente_numero: number;
  estado: EstadoDiente;
  notas?: string;
}

// Para el estado local de la pantalla
export interface MapaDientes {
  [key: number]: EstadoDiente;
}