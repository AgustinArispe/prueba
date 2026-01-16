"use server";
import {IEmpleadoContactInfo} from "@/app/shared-frontend/empleabot_shared/perfil/definitions/IEmpleado";
import {IEmpleado} from "@/lib/definitions/Empleado";
import {URL_BACKEND} from "@/lib/definitions/definitions";

export const getTeamMates = async(idEmpleado: string) =>{

    const response = await fetch(`${URL_BACKEND}/empleados/${idEmpleado}/companieros/`, {
        method: 'GET',
        headers: {
            'Content-Type': 'application/json',
        },
    });

    if (!response.ok) {
        throw new Error(`Error fetching team mates: ${response.statusText}`);
    }

    const data = await response.json();
    return data;
}

export const empleadoToContactProfile = async (empleado:IEmpleado): Promise<IEmpleadoContactInfo> => {
    return {
        idEmpleado: empleado.id,
        nombre: empleado.nombre,
        avatar: empleado.avatar,
        email: empleado.email,
        rol: empleado.rol,
        estado: "Activo",
        telefono: "No disponible", // Asumiendo que no hay campo de telefono en IEmpleado
        ultimaActividad: "No disponible", // Asumiendo que no hay campo de ultimaActividad en IEmpleado
        proyectosActivos: empleado.proyectos.length
    };
}