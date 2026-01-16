import {URL_BACKEND} from "@/lib/definitions/definitions";
import {NextResponse} from "next/server";
import {IEmpleado, ISystemEmpleadoAuthWithToken} from "@/lib/definitions/Empleado";
import {ISystemAuthToken} from "@/app/shared-frontend/auth2/lib/definitions";

export async function POST(request: Request) {

    const {email, password}: { email: string; password: string } = await request.json();

    try {
        const response = await fetch(`${URL_BACKEND}/empleados/email/${email}`)
        if (!response.ok) {
            return NextResponse.json({error: "invalid email or password"}, {status: 400});
        }

        const user: IEmpleado = await response.json();

        const usertoken: ISystemAuthToken = {
            idToken: "",
            refreshToken: "",
            expiresIn: 3599 * 24, // 24 hours
            uid: user.id,
            email: user.email,
        }

        const userWithoutRelaciones: IEmpleado = {
            ...user,
            relaciones: [] // Exclude relaciones for the token
        }

        const userTokenResponse: ISystemEmpleadoAuthWithToken = {
            ...usertoken,
            userData: userWithoutRelaciones
        }

        // await saveSession<ISystemEmpleadoAuthWithToken>(userTokenResponse);

        return NextResponse.json(userTokenResponse);
    } catch (error) {
        console.error("Error during login:", error);
        return NextResponse.json({error: "An error occurred during login"}, {status: 499});
    }
}
