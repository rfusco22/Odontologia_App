import express, { Application } from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import morgan from 'morgan';

// 1. Importar el inicializador del Scheduler
import { initScheduler } from './services/scheduler'; 

// Importar Rutas Maestras
import apiRoutes from './routes/index';

// Importar Middlewares Globales
import { manejadorDeErrores } from './middleware/error.middleware';

dotenv.config();

class Server {
    private app: Application;
    private port: string;
    private apiPaths = {
        api: '/api'
    };

    constructor() {
        this.app = express();
        this.port = process.env.PORT || '3000';

        // Métodos iniciales
        this.middlewares();
        this.routes();
        this.errorHandling();

        // 🔥 2. ACTIVAR EL MOTOR DE NOTIFICACIONES AUTOMÁTICAS
        // Esto arranca el cron job apenas se instancia el servidor
        this.startAutomations();
    }

    private startAutomations() {
        try {
            initScheduler();
            console.log('✅ Automatizaciones de FuscoDevs activadas');
        } catch (error) {
            console.error('❌ Error al iniciar automatizaciones:', error);
        }
    }

    middlewares() {
        this.app.use(cors());
        this.app.use(express.json());
        this.app.use(morgan('dev'));
        this.app.use(express.static('public'));
    }

    routes() {
        this.app.use(this.apiPaths.api, apiRoutes);
    }

    errorHandling() {
        this.app.use(manejadorDeErrores);
    }

    listen() {
        this.app.listen(this.port, () => {
            console.log('-------------------------------------------');
            console.log(`🚀 Servidor Dental corriendo en puerto: ${this.port}`);
            console.log(`📍 API Base: http://localhost:${this.port}/api`);
            console.log('📡 Monitor de Citas: Activo (8:00 AM daily)');
            console.log('-------------------------------------------');
        });
    }
}

const server = new Server();
server.listen();

export default server;