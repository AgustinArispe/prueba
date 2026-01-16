export type Role =
    | "jefe de rrhh"
    | "desarrollador"
    | "tester"
    | "ux designer"
    | "scrum master"
    | "product owner"
    | "analista senior de rrhh"
    | "analista de rrhh"
    | "especialista en clima laboral"
    | "dev"
    | "manager"
    | "leader";


export type Permission =
    "view_users"
    | "view_quejas"

const permission_base: Permission[] = [
    "view_users",
]

const permission_recursos_humanos: Permission[] = [
    ...permission_base,
    "view_quejas"
]

export const RolePermissions: Record<Role, Permission[]> = {
    desarrollador: permission_base,
    tester: permission_base,
    "ux designer": permission_base,
    "scrum master": permission_base,
    "product owner": permission_base,
    dev: permission_base,
    manager: permission_base,
    leader: permission_base,
    "analista senior de rrhh": permission_recursos_humanos,
    "analista de rrhh": permission_recursos_humanos,
    "especialista en clima laboral": permission_recursos_humanos,
    "jefe de rrhh": permission_recursos_humanos,

};