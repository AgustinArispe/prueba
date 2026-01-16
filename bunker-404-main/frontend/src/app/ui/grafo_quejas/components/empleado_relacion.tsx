"use client";
import {IEmpleado} from "@/lib/definitions/Empleado";
import {useEffect, useState} from "react";
import {getEmpleadoById} from "@/lib/actions/perfiles/id/get/get_empleado_base_action";

export const getInitials = (nombre: string, apellido: string) => {
    return `${nombre.charAt(0)}${apellido.charAt(0)}`.toUpperCase()
}

export const EmpleadoCard = ({idEmpleado}: { idEmpleado: string }) => {

    const [empleado, setEmpleado] = useState<IEmpleado | undefined>(undefined)

    useEffect(() => {
        (async()=>{
            try {
                const e = await getEmpleadoById(idEmpleado)
                setEmpleado(e)
            }catch (error) {
                console.error("Error fetching employee data:", error);
            }
        })()
    }, [idEmpleado]);

    if (!empleado) {
        return <div className="flex items-center space-x-3">
            <div className="w-12 h-12 rounded-full bg-gray-200 flex items-center justify-center">
                <span className="text-gray-500 font-semibold text-sm">Cargando...</span>
            </div>
        </div>
    }

    return <div className="flex items-center space-x-3">
        <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center">
            <span className="text-blue-700 font-semibold text-sm">
                {getInitials(empleado.nombre, empleado.apellido)}
            </span>
        </div>
        <div className="flex-1">
            <h3 className="font-semibold text-lg">
                {empleado.nombre} {empleado.apellido}
            </h3>
            <p className="text-sm text-muted-foreground">{empleado.rol}</p>
            <p className="text-xs text-muted-foreground">{empleado.email}</p>
        </div>
    </div>
}