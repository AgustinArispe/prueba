"use server"
import {URL_BACKEND} from "@/lib/definitions/definitions";
import {IQueja} from "@/lib/definitions/Queja";

export const getQuejasBetweenActions = async (idEmpleado1: string, idEmpleado2: string) => {
    try {
        const response = await fetch(`${URL_BACKEND}/quejas/${idEmpleado1}/${idEmpleado2}`)
        if (!response.ok) {
            throw new Error(response.status.toString(), {
                cause: {
                    statusbar: response.status,
                }
            });
        }
        const data: IQueja[] = await response.json();
        return data;
    } catch (error) {
        if (error instanceof Error) {
            console.log("Error fetching quejas:", error.cause?.statusbar || "");
        } else {
            console.log("Error fetching quejas");
        }
        return [];
    }


}