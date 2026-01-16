import {redirect} from "next/navigation";
import {getSession} from "@/app/shared-frontend/auth2/lib/actions/auth";
import {ISystemEmpleadoAuthWithToken} from "@/lib/definitions/Empleado";

export default async function Home() {
    const tokenInfo = await getSession<ISystemEmpleadoAuthWithToken>();
    if (!tokenInfo)
        return redirect("/login");

    // Aquí puedes usar userToken para mostrar información del usuario o realizar otras acciones
    redirect(`/perfil/${tokenInfo.uid}`);
}
