import React from 'react';
import {LateralNavbarNavigation} from "@/app/shared-frontend/lateral-navbar";
import {ChartCandlestick, ChartScatter, HomeIcon, MessageSquareWarning} from "lucide-react";
import {BrainAIIcon} from "@/components/ui/brainIcon";
import {LogOutI} from "@/components/ui/LogOut";
import {getEmpleadoByEmail } from "@/lib/actions/perfiles/id/get/get_empleado_base_action";
import {hasPermissions} from "@/app/shared-frontend/auth2/lib/actions/permission";
import {getSession} from "@/app/shared-frontend/auth2/lib/actions/auth";
import {ISystemEmpleadoAuthWithToken} from "@/lib/definitions/Empleado";
import {redirect} from "next/navigation";

const RedirectToLoginLayout = async ({
                                         children,
                                     }: Readonly<{
    children: React.ReactNode;
}>) => {

    const token:ISystemEmpleadoAuthWithToken | null = await getSession();
    if (!token){
        redirect("/")
    }
    const vistas = await hasPermissions(["view_quejas", "view_users"]);

    const navItems = []

    if (vistas.has("view_users"))
        navItems.push({title: "Mi Perfil", href: `/perfil/${token.userData.id}`, icon: <HomeIcon className={"w-5 h-5"}/>});

    navItems.push({title: "Chat", href: "/chat", icon: <BrainAIIcon/>})


    if (vistas.has("view_quejas")) {
        navItems.push({title: "Quejas", href: "/quejas", icon: <MessageSquareWarning className={"w-5 h-5"}/>});
        navItems.push({title: "Clima Laboral", href: "/clima-laboral", icon: <ChartCandlestick className={"w-5 h-5"}/>})
        navItems.push({title: "Grafo Quejas", href: "/grafo-queja", icon: <ChartScatter className={"w-5 h-5"}/>})
    }



    const user = await getEmpleadoByEmail(token.email);

    return <React.Fragment>
        <LateralNavbarNavigation
            userName={user.nombre}
            userRole={`${user.rol}`}
            navItems={navItems}
            footerItems={[{title: "Cerrar sesión", href: "/logout", icon: <LogOutI/>}]}
            className={"h-screen sticky top-0"}
        />
        <div className="flex flex-col max-w-screen flex-1">
            {children}
        </div>
    </React.Fragment>
}

export default RedirectToLoginLayout;