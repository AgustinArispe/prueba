"use server";

import {URL_BACKEND, URL_BACKEND_COMPARTIDO_NARANJA} from "@/lib/definitions/definitions";
import {IEmpleado, IEmpleadoCompartido} from "@/lib/definitions/Empleado";
import {IBaseProfile} from "@/app/shared-frontend/empleabot_shared/perfil/definitions/IEmpleado";
import {transformSharedEmpleadoToEmpleado} from "@/lib/utils";

export const getEmpleadoByEmail = async (email: string): Promise<IEmpleado> => {

    const response = await fetch(`${URL_BACKEND}/empleados/email/${email}/`);


    if (!response.ok && response.status === 404){
        const response2 = await fetch(`${URL_BACKEND_COMPARTIDO_NARANJA}/users`)

        if (!response2.ok)
            throw new Error(`Error fetching shared employee data: ${response2.statusText}`);
        const empleadosCompartidos: IEmpleadoCompartido[] = await response2.json();

        const empleadoCompartido = empleadosCompartidos.find(emp => emp.email === email);

        if (!empleadoCompartido) {
            throw new Error(`Empleado with ID ${email} not found in shared data.`);
        }
        return transformSharedEmpleadoToEmpleado(empleadoCompartido);
    }

    if (!response.ok)
        throw new Error(`Error fetching employee data: ${response.statusText}`);

    const data: IEmpleado = await response.json();
    return data;
}

export const getEmpleadoById = async (id: string):Promise<IEmpleado> => {


    const response = await fetch(`${URL_BACKEND}/empleados/${id}/`);

    if (!response.ok && response.status === 404){
        const response2 = await fetch(`${URL_BACKEND_COMPARTIDO_NARANJA}/users/`)

        if (!response2.ok)
            throw new Error(`Error fetching shared employee data: ${response2.statusText}`);
        const empleadosCompartidos: IEmpleadoCompartido[] = await response2.json();

        const empleadoCompartido = empleadosCompartidos.find(emp => emp.id === id);

        if (!empleadoCompartido) {
            throw new Error(`Empleado with ID ${id} not found in shared data.`);
        }
        return transformSharedEmpleadoToEmpleado(empleadoCompartido);
    }

    if (!response.ok)
        throw new Error(`Error fetching employee data: ${response.statusText}`);

    const data:IEmpleado = await response.json();
    return data;

}

export const empleadoToBaseProfile = async (empleado: IEmpleado): Promise<IBaseProfile> => {
    return {
        nombre: empleado.nombre,
        cargo: empleado.rol,
        avatar: empleado.avatar,
        departamento: empleado.departamento,
        equipos_asignados: empleado.equipos,
        cantidad_proyectos: empleado.proyectos.length,
        estado: "Activo",
        habilidades: ["JavaScript", "React", "Node.js"], // Ejemplo de habilidades
    };
}