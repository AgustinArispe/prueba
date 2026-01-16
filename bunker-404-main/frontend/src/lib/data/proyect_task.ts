import {TareaPorProyecto} from "@/app/shared-frontend/empleabot_shared/perfil/definitions/ITareas";

const proyectTaskData: TareaPorProyecto[] = [
    {
        idProyecto: 'p1',
        projectName: 'BUNKER 404',
        tareas: [
            {
                idTarea: 't1',
                titulo: 'Desarrollo de componente de perfil',
                fecha_limite: '2023-11-30',
                prioridad: 'Alta',
                estado: 'En progreso',
                tiempoEstimado: '8h',
                tiempoUtilizado: '4h'
            },
            {
                idTarea: 't2',
                titulo: 'Implementación de autenticación',
                fecha_limite: '2023-12-05',
                prioridad: 'Alta',
                estado: 'Pendiente',
                tiempoEstimado: '12h',
                tiempoUtilizado: '0h'
            }
        ]
    },
    {
        idProyecto: 'p2',
        projectName: 'Sistema de Gestión',
        tareas: [
            {
                idTarea: 't3',
                titulo: 'Diseño de base de datos',
                fecha_limite: '2023-12-10',
                prioridad: 'Media',
                estado: 'Completado',
                tiempoEstimado: '10h',
                tiempoUtilizado: '9h'
            },
            {
                idTarea: 't4',
                titulo: 'Creación de API REST',
                fecha_limite: '2023-12-15',
                prioridad: 'Media',
                estado: 'En progreso',
                tiempoEstimado: '20h',
                tiempoUtilizado: '5h'
            },
            {
                idTarea: 't5',
                titulo: 'Documentación de endpoints',
                fecha_limite: '2023-12-20',
                prioridad: 'Baja',
                estado: 'Pendiente',
                tiempoEstimado: '6h',
                tiempoUtilizado: '0h'
            }
        ]
    }
];

export const getProyectTaskDataMock = async (): Promise<TareaPorProyecto[]> => {
    await new Promise(resolve => setTimeout(resolve, 1000));
    return proyectTaskData;
}