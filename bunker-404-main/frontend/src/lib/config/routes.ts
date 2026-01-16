import {Permission} from "@/lib/config/permission";

export const publicRoutes = ['/login', '/signup', '/forgot-password', '/reset-password'];

export const privateWithAuthRoutes: {
    url: string;
    permissions: Permission[]
}[] = [
    {
        url: '/perfil',
        permissions: ["view_users"]
    },
    {
        url: "/clima-laboral",
        permissions: ["view_quejas"]
    },
    {
        url: "/grafo-queja",
        permissions: ["view_quejas"]
    },
    {
        url: "/quejas",
        permissions: ["view_quejas"]
    }
];