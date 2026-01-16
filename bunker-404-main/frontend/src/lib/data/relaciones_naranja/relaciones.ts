import {IEmpleado, IEmpleadoCompartido, IEmpleadoRelaciones} from "@/lib/definitions/Empleado";
import {CATEGORIAS_RELACIONES, PROBABILIDAD_RELACION_DIFERENTE_EQUIPO, PROBABILIDAD_RELACION_MISMO_EQUIPO} from "@/lib/data/relaciones_naranja/constants";
import {EQUIPO_NARANJA_ID} from "@/lib/definitions/definitions";

const obtenerRelacion = (otro : IEmpleado | IEmpleadoCompartido) =>{
    const keysCategorias = Object.keys(CATEGORIAS_RELACIONES) as (keyof typeof CATEGORIAS_RELACIONES)[];
    const keyAleatoria = Math.floor(Math.random() * keysCategorias.length);
    const tipo_relacion = keysCategorias[keyAleatoria];
    const contexto = CATEGORIAS_RELACIONES[tipo_relacion]; // <- Ya sin error
    const contextoAleatorio = contexto[Math.floor(Math.random() * contexto.length)];
    return {
        id_empleado: otro.id,
        tipo_relacion: `${tipo_relacion} : ${contextoAleatorio}`,
    };
}

export const transformarYRelacionarEmpleadosNaranja = (
    empleadosBase: IEmpleado[],
    empleadosNaranjaRaw: IEmpleadoCompartido[]
): IEmpleado[] => {

    // Transformar empleados compartidos a IEmpleado y generar relaciones
    const empleadosTransformados: IEmpleado[] = empleadosNaranjaRaw.map((empleadoCompartido) => {
        const relaciones: IEmpleadoRelaciones[] = [];

        for (const otro of empleadosBase) {
            if (Math.random() < PROBABILIDAD_RELACION_DIFERENTE_EQUIPO)
                relaciones.push(obtenerRelacion(otro));
        }

        for (const otro of empleadosNaranjaRaw) {
            if (otro.id === empleadoCompartido.id) continue; // Evitar relacionar con sí mismo

            if (Math.random() < PROBABILIDAD_RELACION_MISMO_EQUIPO)
                relaciones.push(obtenerRelacion(otro));

        }

        const [nombre, apellido] = empleadoCompartido.name.split(" ");

        return {
            id: empleadoCompartido.id,
            nombre: nombre || "",
            apellido: apellido || "",
            avatar: empleadoCompartido.avatar || "",
            email: empleadoCompartido.email,
            rol: empleadoCompartido.role,
            equipos: [EQUIPO_NARANJA_ID],
            proyectos: ["ClonDesarrollador"],
            departamento: EQUIPO_NARANJA_ID,
            relaciones
        };
    });

    return empleadosTransformados;
};