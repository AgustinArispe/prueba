import {ISystemEmpleadoAuthWithToken} from "@/lib/definitions/Empleado";

/*{
    "id": "L3marjLaBkUhTzQFTk8G",
    "nombre": "Serafina",
    "apellido": "Bueno",
    "avatar": "https://picsum.photos/500/620",
    "email": "chamorroamerico@example.net",
    "rol": "Jefe de RRHH",
    "equipos": [
        "IDDaQFdsOflnzXPM7ZvG"
    ],
    "proyectos": [],
    "departamento": "IDDaQFdsOflnzXPM7ZvG",
}*/

export const UserTokenTest:ISystemEmpleadoAuthWithToken = {
    idToken: "test-id-token",
    refreshToken: "test-refresh-token",
    expiresIn: 3600,
    uid: "L3marjLaBkUhTzQFTk8G",
    email: "chamorroamerico@example.net",
    userData:{
        id: "L3marjLaBkUhTzQFTk8G",
        nombre: "Serafina",
        apellido: "Bueno",
        avatar: "https://picsum.photos/500/620",
        email: "chamorroamerico@example.net",
        rol: "Jefe de RRHH",
        equipos: [
            "IDDaQFdsOflnzXPM7ZvG"
        ],
        proyectos: [],
        departamento: "IDDaQFdsOflnzXPM7ZvG",
        relaciones: []
    }
}