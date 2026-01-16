"use server";
import {URL_BACKEND} from "@/lib/definitions/definitions";
import {Conversation} from "@/lib/definitions/Conversacion";
import {TemaInteraccion} from "@/lib/definitions/TemaInteraccion";

export const getConversacionesBetween = async (idEmpleado1: string, idEmpleado2: string) => {
    try {
        const response = await fetch(`${URL_BACKEND}/conversations/usuario/${idEmpleado1}`)

        if (!response.ok)
            throw new Error(`Error al obtener conversaciones: ${response.statusText}`);

        const data: Conversation[] = await response.json();
        return data;
    }catch (error) {
        console.log("Error al obtener conversaciones:", error);
        return [];
    }

}

export const getInteraccionesBetween = async (idEmpleado1: string, idEmpleado2: string) => {
    const conversaciones = await getConversacionesBetween(idEmpleado1, idEmpleado2);


    if (!conversaciones || !Array.isArray(conversaciones))
        throw new Error("No se encontraron conversaciones entre los empleados.");

    const interacciones:TemaInteraccion[] = conversaciones.flatMap(
        (c) => c.tema_iteracciones ?? []
    );

    if (!interacciones || !Array.isArray(interacciones))
        throw new Error("No se encontraron interacciones en las conversaciones.");

    return interacciones;
}