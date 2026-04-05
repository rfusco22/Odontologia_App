import { Request, Response, NextFunction } from 'express';

export const manejadorDeErrores = (err: any, req: Request, res: Response, next: NextFunction) => {
    console.error(err.stack); // Registra el error en la consola del servidor

    const status = err.status || 500;
    const message = err.message || "Ocurrió un error interno en el servidor dental.";

    res.status(status).json({
        error: true,
        message: message
    });
};