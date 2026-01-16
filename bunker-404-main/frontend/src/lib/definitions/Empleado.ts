import {ISystemAuthToken} from "@/app/shared-frontend/auth2/lib/definitions";

export interface IEmpleadoRelaciones {
    id_empleado: string;
    tipo_relacion: string;
}

export interface IEmpleadoCompartido {
    name: string;
    private_notes: string[];
    max_hours: number;
    id: string;
    hours: number;
    role: 'manager' | string; // Puede usar un union type más específico si hay más roles
    avatar: string;
    soft_skills: string[];
    email: string;
    hard_skills: string[];
    public_notes: string[];
}

export interface IEmpleadoBase {
    id: string;
    nombre: string;
    avatar: string;
    email: string;
    rol: string;
}

export interface IEmpleado extends IEmpleadoBase {
    apellido: string;
    equipos: string[];
    proyectos: string[];
    departamento: string;
    relaciones: IEmpleadoRelaciones[];
}

export interface ISystemEmpleadoAuthWithToken extends ISystemAuthToken {
    userData: IEmpleado;
}


