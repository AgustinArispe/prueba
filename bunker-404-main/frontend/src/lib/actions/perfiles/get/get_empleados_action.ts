"use server";

import {IEmpleado, IEmpleadoCompartido } from "@/lib/definitions/Empleado";
import {URL_BACKEND, URL_BACKEND_COMPARTIDO_NARANJA} from "@/lib/definitions/definitions";
import {transformarYRelacionarEmpleadosNaranja} from "@/lib/data/relaciones_naranja/relaciones";

export const getEmpleados = async (): Promise<IEmpleado[]> => {

    try {
        const [resBunker, resCompartido] = await Promise.all([
            fetch(`${URL_BACKEND}/empleados/`),
            fetch(`${URL_BACKEND_COMPARTIDO_NARANJA}/users`)
        ]);

        // ✅ Log del texto de ambos por si devuelven algo inesperado
        const textBunker = await resBunker.text();
        const textCompartido = await resCompartido.text();

        console.log("🔵 ResBunker status:", resBunker.status);
        console.log("🔵 ResBunker body:", textBunker);
        console.log("🟠 ResCompartido status:", resCompartido.status);
        console.log("🟠 ResCompartido body:", textCompartido);

        if (!resCompartido.ok) {
            throw new Error(`Error fetching empleados compartido: ${resCompartido.statusText}`);
        }

        if (!resBunker.ok) {
            throw new Error(`Error fetching empleados bunker: ${resBunker.statusText}`);
        }

        // 👇 Ya tenemos el texto, así que parseamos manualmente
        const data: IEmpleado[] = JSON.parse(textBunker);
        const empleadosCompartidos: IEmpleado[] = transformarYRelacionarEmpleadosNaranja(
            data,
            JSON.parse(textCompartido) as IEmpleadoCompartido[]
        );

        data.push(...empleadosCompartidos);
        return data;
    } catch (error) {
        console.error("❌ Error en getEmpleados:", error);
        return [];
    }
};



export const toEmpleadoReducido = async (empleado: IEmpleado): Promise<{
    id: string;
    name: string;
    avatar: string;
    role: string;
    totalProyectos: number;
    totalTareas: number;
}> => {
    return Promise.resolve({
        id: empleado.id,
        name: empleado.nombre,
        avatar: empleado.avatar || "",
        role: empleado.rol,
        totalProyectos: empleado.proyectos.length,
        totalTareas: Math.floor(Math.random() * 10)
    });
}