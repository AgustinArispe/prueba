import {IEquipo} from "@/lib/definitions/Equipos";
import {URL_BACKEND} from "@/lib/definitions/definitions";

export const obtenerEquipos = async (): Promise<IEquipo[]> => {
  
    const response = await fetch(`${URL_BACKEND}/equipos/`, {
        method: "GET",
        headers: {
            'Content-Type': 'application/json',
        },
    });

    if (!response.ok) {
        const error = await response.text();
        throw new Error(error);
    }

    const data: IEquipo[] = await response.json();
    return data;
}