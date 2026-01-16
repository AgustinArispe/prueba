import {IProyecto} from "@/app/shared-frontend/empleabot_shared/perfil/definitions/IProyecto";

const proyectosBaseData : IProyecto[] = [
    {
        id: "p001",
        proyectName: "Sistema de Gestión",
        fechaIncio: "2024-01-15",
        fechaFin: "2024-06-30",
        tareas: ["t1", "t2", "t3", "t4"],
        prioridad: "Alta",
        lider: "Juan Pérez"
    },
    {
        id: "p002",
        proyectName: "App de Inventario",
        fechaIncio: "2024-03-01",
        fechaFin: "2024-08-15",
        tareas: ["t1", "t2"],
        prioridad: "Media",
        lider: "Ana Gómez"
    },
    {
        id: "p003",
        proyectName: "Migración a la nube",
        fechaIncio: "2024-02-10",
        fechaFin: "2024-05-30",
        tareas: ["t1", "t2", "t3", "t4", "t5", "t6"],
        prioridad: "Alta",
        lider: "Carlos Ruiz"
    }
];

export const getProyectDataMock = async (idEmpleado:string) =>{
    await new Promise(resolve => setTimeout(resolve, 1000));
    return proyectosBaseData;
}