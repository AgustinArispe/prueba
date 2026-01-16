"use server";

import {IEmpleado, IEmpleadoRelaciones} from "@/lib/definitions/Empleado";
import {getEmpleados} from "@/lib/actions/perfiles/get/get_empleados_action";

const deduplicarRelaciones = (
    relaciones: IEmpleadoRelaciones[]
): IEmpleadoRelaciones[] => {
    const mapa = new Map<string, IEmpleadoRelaciones>();
    for (const r of relaciones) {
        if (!mapa.has(r.id_empleado)) {
            mapa.set(r.id_empleado, r); // se queda con la primera ocurrencia
        }
    }
    return Array.from(mapa.values());
}


export const getEmpleadosRelaciones = async (): Promise<IEmpleado[]> => {
    const empleadosOriginales = await getEmpleados();
    // const empleadosIds = new Set(empleadosOriginales.map(e => e.id));
    const empleadosIds = new Set(empleadosOriginales.map(e => e.id));

    return empleadosOriginales.map(empleado => ({
        ...empleado,
        relaciones: deduplicarRelaciones(empleado.relaciones)
            .filter(rel => empleadosIds.has(rel.id_empleado)) // solo relaciones válidas
    }));
}
