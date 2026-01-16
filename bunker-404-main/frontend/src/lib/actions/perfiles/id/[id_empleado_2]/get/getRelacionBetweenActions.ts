"use server";
import {URL_BACKEND} from "@/lib/definitions/definitions";

export const getRelacionBetween = async (idEmpleado1: string, idEmpleado2: string) => {
    try {
        const relacion = await fetch(`${URL_BACKEND}/empleados/relacion/${idEmpleado1}/${idEmpleado2}`)
        if (!relacion.ok) {
            throw new Error(`Error al obtener la relación entre ${idEmpleado1} y ${idEmpleado2}`);
        }
        const data: string = await relacion.json();
        const tipoRelacion = data.split(":")
            .map((item) => item.trim())
        return {
            tipo: tipoRelacion[0],
            contexto: tipoRelacion[1] || "No se proporcionó contexto adicional."
        };
    } catch (error) {
        return {
            tipo: "Desconocido",
            contexto: "No se pudo obtener información de la relación."
        }
    }


}