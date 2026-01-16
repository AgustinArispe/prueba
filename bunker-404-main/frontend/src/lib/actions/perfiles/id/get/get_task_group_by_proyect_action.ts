"use server";
import {URL_BACKEND} from "@/lib/definitions/definitions";
import {TareaPorProyecto} from "@/app/shared-frontend/empleabot_shared/perfil/definitions/ITareas";
import {getProyectTaskDataMock} from "@/lib/data/proyect_task";

export const getTaskGroupByProyect = async (idEmpleado : string):Promise<TareaPorProyecto[]> =>{
    return await getProyectTaskDataMock();
    /*const response = await fetch(`${URL_BACKEND}/empleados/${idEmpleado}/proyectos/tareas`, {
        method: 'GET',
        headers: {
            'Content-Type': 'application/json',
        },
    });

    if (!response.ok) {
        throw new Error(`Error fetching task groups by project: ${response.statusText}`);
    }

    const data = await response.json();
    return data;*/
}