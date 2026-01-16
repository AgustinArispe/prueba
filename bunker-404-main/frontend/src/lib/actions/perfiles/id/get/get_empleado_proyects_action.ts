"use server";

import {URL_BACKEND} from "@/lib/definitions/definitions";
import {IProyecto} from "@/app/shared-frontend/empleabot_shared/perfil/definitions/IProyecto";
import {getProyectDataMock} from "@/lib/data/proyects";

export const getEmpleadoProyects = async (idEmpleado: string): Promise<IProyecto[]> => {

    return await getProyectDataMock(idEmpleado);

    /*const response = await fetch(`${URL_BACKEND}/empleados/${idEmpleado}/proyectos`, {
        method: 'GET',
        headers: {
            'Content-Type': 'application/json',
        },
    });

    if (!response.ok) {
        throw new Error(`Error fetching employee projects: ${response.statusText}`);
    }

    const data: IProyecto[] = await response.json();
    return data;*/
}