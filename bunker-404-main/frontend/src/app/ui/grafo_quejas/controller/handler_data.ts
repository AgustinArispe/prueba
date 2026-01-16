import {IEmpleado} from "@/lib/definitions/Empleado";
import {EMOCIONES_NEGATIVAS, EMOCIONES_POSITIVAS, StatsPorEmpleado, TFilterOptions, TStatsGenerales} from "@/app/ui/grafo_quejas/controller/types";
import {obtenerEquipos} from "@/lib/actions/equipos/get/obtener_equipos";

const regexNeg = new RegExp(`\\b(${[...EMOCIONES_NEGATIVAS].join('|')})\\b`, 'i');
const regexPos = new RegExp(`\\b(${[...EMOCIONES_POSITIVAS].join('|')})\\b`, 'i');


const isPositiveEmotion = (text: string): boolean =>
    regexPos.test(text)


const isNegativeEmotion = (text: string): boolean =>
    regexNeg.test(text)


export const estadisticasPorEmpleado = (empleados: IEmpleado[]): StatsPorEmpleado[] => {
    const cantidadSalidaPorEmpleado = new Map<string, number>();
    const cantidadEntradaPorEmpleado = new Map<string, number>();
    const cantidadRelacionesNegativasSalientesPorEmpleado = new Map<string, number>();
    const cantidadRelacionesPositivasSalientesPorEmpleado = new Map<string, number>();

    // Función utilitaria para incrementar valores en Maps
    const incrementarMapa = (mapa: Map<string, number>, clave: string) => {
        mapa.set(clave, (mapa.get(clave) || 0) + 1);
    };

    for (const empleado of empleados) {
        const id = empleado.id;

        for (const relacion of empleado.relaciones || []) {
            const destinoId = relacion.id_empleado;
            const tipo = relacion.tipo_relacion;

            incrementarMapa(cantidadSalidaPorEmpleado, id);
            incrementarMapa(cantidadEntradaPorEmpleado, destinoId);

            if (isNegativeEmotion(tipo))
                incrementarMapa(cantidadRelacionesNegativasSalientesPorEmpleado, id);


            if (isPositiveEmotion(tipo))
                incrementarMapa(cantidadRelacionesPositivasSalientesPorEmpleado, id);

        }
    }

    return empleados.map(empleado => {
        const id = empleado.id;

        const cantidadSalida = cantidadSalidaPorEmpleado.get(id) || 0;
        const cantidadEntrada = cantidadEntradaPorEmpleado.get(id) || 0;
        const cantidadRelacionesPositivasSalientes = cantidadRelacionesPositivasSalientesPorEmpleado.get(id) || 0;
        const cantidadRelacionesNegativasSalientes = cantidadRelacionesNegativasSalientesPorEmpleado.get(id) || 0;

        const esAislado = cantidadSalida === 0 && cantidadEntrada === 0;
        const soloSalientes = !esAislado && cantidadEntrada === 0;
        const soloEntrantes = !esAislado && cantidadSalida === 0;

        return {
            empleado,
            relacionesPositivasSalientes: cantidadRelacionesPositivasSalientes,
            relacionesNegativasSalientes: cantidadRelacionesNegativasSalientes,
            relacionesSalientes: cantidadSalida,
            relacionesEntrantes: cantidadEntrada,
            totalRelaciones: cantidadSalida + cantidadEntrada,
            esAislado,
            soloSalientes,
            soloEntrantes
        };
    });
};
;


function contarTiposDeRelacion(empleados: IEmpleado[]): {
    sinRelaciones: number;
    soloSalida: number;
    soloEntrada: number;
} {
    const salida = new Set<string>();
    const entrada = new Set<string>();

    empleados.forEach(e => {
        if (e.relaciones?.length) {
            salida.add(e.id);
            e.relaciones.forEach(r => entrada.add(r.id_empleado));
        }
    });

    const interseccion = [...salida].reduce((acc, id) => acc + (entrada.has(id) ? 1 : 0), 0);
    const unionSize = new Set([...salida, ...entrada]).size;

    return {
        sinRelaciones: empleados.length - unionSize,
        soloSalida: salida.size - interseccion,
        soloEntrada: entrada.size - interseccion,
    };
}

const countConflict = (empleados: IEmpleado[]): {
    countHighConflict: number;
    countHighPositive: number;
} => {
    // Precompilamos los RegExp con palabras completas e insensibilidad de mayúsculas

    const conflictCount = new Map<string, number>();
    const positiveCount = new Map<string, number>();

    empleados.forEach(empleado => {
        empleado.relaciones?.forEach(relacion => {
            const texto = relacion.tipo_relacion;

            if (isNegativeEmotion(texto)) {
                const prev = conflictCount.get(relacion.id_empleado) ?? 0;
                conflictCount.set(relacion.id_empleado, prev + 1);
            }

            if (isPositiveEmotion(texto)) {
                const prev = positiveCount.get(relacion.id_empleado) ?? 0;
                positiveCount.set(relacion.id_empleado, prev + 1);
            }
        });
    });

    const countHighConflict = [...conflictCount.values()].filter(count => count >= 2).length;
    const countHighPositive = [...positiveCount.values()].filter(count => count >= 3).length;

    return {
        countHighConflict,
        countHighPositive,
    };
};

const getEquiposStats = async (
    empleados: IEmpleado[],
): Promise<Record<string, { nombre: string; cantidad: number }>> => {

    const equipos = await obtenerEquipos()

    // 1. Creamos un Record inicializado con todos los equipos
    const stats: Record<string, { nombre: string; cantidad: number }> = {};
    for (const {id, nombre} of equipos) {
        stats[id] = {nombre, cantidad: 0};
    }

    // 2. Recorremos empleados y simplemente incrementamos la propiedad existente
    for (const {equipos: equiposIds} of empleados) {
        for (const equipoId of equiposIds) {
            // Si por alguna razón no existiera en el Record, lo añadimos al vuelo
            if (!stats[equipoId]) {
                stats[equipoId] = {nombre: 'Desconocido', cantidad: 0};
            }
            stats[equipoId].cantidad++;
        }
    }

    // 3. Devolvemos directamente el Record (sin Object.fromEntries)
    return stats;
};


export const handlerData = async (empleados: IEmpleado[]): Promise<TStatsGenerales> => {

    if (!empleados || empleados.length === 0) {
        return {
            total: 0,
            equipos: {},
            countFiltered: 0,
            countIsolated: 0,
            countOnlyOutgoing: 0,
            countOnlyIncoming: 0,
            countHighConflict: 0,
            countHighPositive: 0,
        }
    }

    const [countRelaciones, countConflicts, equipos] = await Promise.all([contarTiposDeRelacion(empleados), countConflict(empleados), getEquiposStats(empleados)])

    const {sinRelaciones, soloSalida, soloEntrada} = countRelaciones;

    const {countHighConflict, countHighPositive} = countConflicts;

    return {
        total: empleados.length,
        equipos: equipos,
        countFiltered: empleados.length, // Placeholder for filtered count
        countIsolated: sinRelaciones,
        countOnlyOutgoing: soloSalida,
        countOnlyIncoming: soloEntrada,
        countHighConflict: countHighConflict,
        countHighPositive: countHighPositive,

    }

}

export const filterData = (empleados: IEmpleado[], filters: TFilterOptions): IEmpleado[] => {
    return estadisticasPorEmpleado(empleados)
        .filter(empleadoEstadistica => {
            const {empleado} = empleadoEstadistica
            const {
                departments,
                isolated,
                onlyOutgoing,
                onlyIncoming,
                minPositive,
                maxPositive,
                minNegative,
                maxNegative
            } = filters

            // Filtro por departamento
            if (departments)
                if (departments.length > 0 && !departments.includes(empleado.equipos[0]))
                    return false

            // Filtro por empleados aislados


            if (isolated && !empleadoEstadistica.esAislado)
                return false

            // Filtro por solo salientes
            if (onlyOutgoing && !empleadoEstadistica.soloSalientes)
                return false

            // Filtro por solo entrantes
            if (onlyIncoming && !empleadoEstadistica.soloEntrantes)
                return false

            // Filtro por relaciones positivas
            if (minPositive || maxPositive) {
                if (empleadoEstadistica.relacionesPositivasSalientes < (minPositive || 0) || empleadoEstadistica.relacionesPositivasSalientes > (maxPositive || Infinity))
                    return false

            }

            // Filtro por relaciones negativas
            if (minNegative || maxNegative)
                if (empleadoEstadistica.relacionesNegativasSalientes < (minNegative || 0) || empleadoEstadistica.relacionesNegativasSalientes > (maxNegative || Infinity))
                    return false

            return true
        })
        .map(e => e.empleado)
}
