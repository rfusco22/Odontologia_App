import { Request, Response, NextFunction } from 'express';

export const isAdmin = (req: any, res: Response, next: NextFunction) => {
    // El 'user' viene decodificado del token JWT
    if (req.user && req.user.rol === 'admin') {
        next();
    } else {
        res.status(403).json({ error: "Acceso denegado. Se requieren permisos de Administrador." });
    }
};