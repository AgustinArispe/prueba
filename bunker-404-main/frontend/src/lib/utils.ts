import {type ClassValue, clsx} from "clsx"
import {twMerge} from "tailwind-merge"
import {IEmpleado, IEmpleadoCompartido} from "@/lib/definitions/Empleado";
import {EQUIPO_NARANJA_ID} from "@/lib/definitions/definitions";

export function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs))
}

export function iconToBase64(
    rawSvg: string
): string {
    return `data:image/svg+xml;base64,${btoa(unescape(encodeURIComponent(rawSvg)))}`;
}

export const resizeHandler = () => {
    const header = document.querySelector<HTMLElement>('#header')
    const footer = document.querySelector<HTMLElement>('#footer')

    const headerHeight = header?.offsetHeight || 0
    const footerHeight = footer?.offsetHeight || 0

    return window.innerHeight - headerHeight - footerHeight;

}

export const transformSharedEmpleadoToEmpleado = (empleado: IEmpleadoCompartido): IEmpleado => {
    const [nombre, apellido] = empleado.name?.split(" ") || ["", ""];
    return {
        id: empleado.id,
        nombre: nombre || "",
        apellido: apellido || "",
        avatar: empleado.avatar || "",
        email: empleado.email,
        rol: empleado.role,
        equipos: [EQUIPO_NARANJA_ID],
        proyectos: ["ClonDesarrollador"],
        departamento: EQUIPO_NARANJA_ID,
        relaciones: [],
    };
}

