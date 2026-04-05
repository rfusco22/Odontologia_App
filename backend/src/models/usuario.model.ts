export interface Usuario {
    id?: number;
    nombre: string;
    email: string;
    password?: string; // El password es opcional al recuperar datos por seguridad
    rol: 'admin' | 'odontologo' | 'recepcion';
    fecha_creacion?: Date;
}

export interface AuthResponse {
    token: string;
    user: Partial<Usuario>;
}