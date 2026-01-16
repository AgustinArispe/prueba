"use server";
import {URL_BACKEND} from "@/lib/definitions/definitions";
import {IQueja, QuejaWithEmisorReceptor} from "@/lib/definitions/Queja";
import {getEmpleados} from "@/lib/actions/perfiles/get/get_empleados_action";
import {IEmpleado} from "@/lib/definitions/Empleado";

export const getQuejas = async (searchTerm? : string, tipoFiltro? : string): Promise<QuejaWithEmisorReceptor[]> => {

    const [quejasResponse, empleadosResponse] = await Promise.all([fetch(`${URL_BACKEND}/quejas/`), getEmpleados()]);

    if (!quejasResponse.ok) {
        throw new Error("Error al obtener las quejas");
    }

    const empleadosMap = new Map(empleadosResponse.map((empleado: IEmpleado) => [empleado.id, empleado]));

    // const quejas: IQueja[] = ((await quejasResponse.json()) as IQueja[]).slice(0, 100);
    const quejas: IQueja[] = await quejasResponse.json();

    return quejas
        .map(queja => {
            const emisor = empleadosMap.get(queja.remitente);
            const receptor = empleadosMap.get(queja.destinatario);
            if (!emisor || !receptor) {
                return null;
            }


            return {
                ...queja,
                remitente: {
                    id: emisor.id,
                    nombre: emisor.nombre,
                    apellido: emisor.apellido,
                    email: emisor.email
                },
                destinatario: {
                    id: receptor.id,
                    nombre: receptor.nombre,
                    apellido: receptor.apellido,
                    email: receptor.email
                }
            };
        })
        .filter((queja): queja is QuejaWithEmisorReceptor => queja !== null)
        .filter(queja => {
            if (!searchTerm && !tipoFiltro) return true;
            const searchMatch = searchTerm ?
                (queja.remitente.nombre.toLowerCase() == searchTerm.toLowerCase()) ||
                (queja.remitente.apellido.toLowerCase() == searchTerm.toLowerCase()) ||
                (queja.destinatario.nombre.toLowerCase() == searchTerm.toLowerCase()) ||
                (queja.destinatario.apellido.toLowerCase() == searchTerm.toLowerCase())
            : true;

            if (!searchMatch) return false;

            return tipoFiltro ? queja.tipo.toLowerCase().includes(tipoFiltro.toLowerCase())
                : true;
        })
}