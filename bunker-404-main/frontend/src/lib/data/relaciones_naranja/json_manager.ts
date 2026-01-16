import fs from 'fs';
import path from 'path';
import { IEmpleado } from "@/lib/definitions/Empleado";

const RUTA_JSON = path.join(process.cwd(), 'data', 'empleados_naranja.json');

export const guardarEmpleadosEnJSON = (empleados: IEmpleado[]): void => {
    const data = JSON.stringify(empleados, null, 2);
    fs.mkdirSync(path.dirname(RUTA_JSON), { recursive: true }); // Asegura que exista el directorio
    fs.writeFileSync(RUTA_JSON, data, 'utf-8');
};

export const leerEmpleadosDesdeJSON = (): IEmpleado[] | null => {
    try {
        if (fs.existsSync(RUTA_JSON)) {
            const data = fs.readFileSync(RUTA_JSON, 'utf-8');
            return JSON.parse(data) as IEmpleado[];
        }
        return null;
    } catch (error) {
        console.error("Error leyendo archivo JSON:", error);
        return null;
    }
};
