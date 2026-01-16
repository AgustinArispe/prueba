export interface IEquipo {
    id: string;
    nombre: string;
    lider: string;
    proyectos: string[];
    activo: boolean;
    fechaCreacion: Date;
}