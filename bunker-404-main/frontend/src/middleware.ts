import {NextRequest, NextResponse} from 'next/server';
import {isAuthenticated, logout} from "@/app/shared-frontend/auth2/lib/actions/auth";
import {hasPermissions} from "@/app/shared-frontend/auth2/lib/actions/permission";
import {publicRoutes, privateWithAuthRoutes} from './lib/config/routes';

export default async function middleware(req: NextRequest) {
    const {pathname} = req.nextUrl;

    if (pathname == "/logout") {
        // Si la ruta es /logout, redirigir a la página de login
        await logout();
        return NextResponse.redirect(new URL('/login', req.url));
    }

    if (pathname == "/login") {
        // Si la ruta es /login, verificar si el usuario ya está autenticado
        const isLoggedIn = await isAuthenticated();
        if (isLoggedIn) {
            // Si el usuario ya está autenticado, redirigir a la página principal
            return NextResponse.redirect(new URL('/', req.url));
        }
        return NextResponse.next();
    }

    // Rutas públicas absolutas
    if (publicRoutes.includes(pathname))
        return NextResponse.next();

    // Verificar si el usuario está autenticado
    const isLoggedIn = await isAuthenticated();

    // Si no está autenticado y la ruta no es pública, redirigir a la página de login
    if (!isLoggedIn) {
        return NextResponse.redirect(new URL('/login', req.url));
    }

    // Rutas públicas condicionales con login (como perfil)
    const privateWithAuthRoute = privateWithAuthRoutes.find(path => pathname.startsWith(path.url));
    if (privateWithAuthRoute) {
        // Verificar permisos
        const hasPerms = await hasPermissions(privateWithAuthRoute.permissions);
        // verificar si el usuario tiene permisos para acceder a la ruta
        const allPermsGranted = hasPerms.size === privateWithAuthRoute.permissions.length;

        // Si no tiene permisos, redirigir a la página de login
        if (!allPermsGranted || !hasPerms.size){
            return NextResponse.redirect(new URL('/logout', req.url));
        }


        return NextResponse.next();
    }

    return NextResponse.next();
}

export const config = {
    matcher: [
        '/((?!api|_next|favicon.ico|.*\\.svg$).*)',
    ],
};
