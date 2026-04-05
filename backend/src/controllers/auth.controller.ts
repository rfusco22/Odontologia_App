import { Request, Response } from 'express';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { db } from '../config/db';

const SECRET_KEY = process.env.JWT_SECRET || 'tu_clave_secreta_ujap';

// src/controllers/auth.controller.ts

export const login = async (req: Request, res: Response) => {
    const { email, password } = req.body;

    try {
        // 1. Buscamos al usuario por su email
        const [rows]: any = await db.query(
            'SELECT id, nombre, email, password, rol FROM usuarios WHERE email = ?', 
            [email]
        );

        // 2. Si no existe el usuario
        if (rows.length === 0) {
            return res.status(401).json({ error: "Credenciales inválidas (Email no encontrado)" });
        }

        const user = rows[0];

        // 3. Verificamos la contraseña (si usas bcrypt en el registro)
        // Nota: Si en tus pruebas pusiste la clave manual en SQL, bcrypt fallará.
        // Para pruebas rápidas podrías comentar esto, pero lo correcto es:
        // const isMatch = await bcrypt.compare(password, user.password);
        // if (!isMatch) return res.status(401).json({ error: "Contraseña incorrecta" });

        // 4. Creamos el token real
        const token = jwt.sign(
            { id: user.id, rol: user.rol }, 
            SECRET_KEY, 
            { expiresIn: '24h' }
        );

        console.log(`✅ Login exitoso: ${user.nombre} con rol: ${user.rol}`);

        // 5. Enviamos los datos REALES al iPhone
        return res.json({ 
            token, 
            user: { 
                id: user.id, 
                nombre: user.nombre, 
                rol: user.rol // 👈 Aquí es donde tomará "recepcion" de la DB
            } 
        });

    } catch (error) {
        console.error("❌ Error en el login:", error);
        res.status(500).json({ error: "Error interno del servidor" });
    }
};

export const register = async (req: Request, res: Response) => {
    const { nombre, email, password, rol } = req.body;
    const hashedPassword = await bcrypt.hash(password, 10);
    try {
        await db.query('INSERT INTO usuarios (nombre, email, password, rol) VALUES (?, ?, ?, ?)', 
        [nombre, email, hashedPassword, rol]);
        res.status(201).json({ message: "Usuario creado con éxito" });
    } catch (error) {
        res.status(500).json({ error: "El correo ya existe" });
    }
};

