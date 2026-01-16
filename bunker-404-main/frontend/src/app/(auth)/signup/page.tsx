import {Signup} from "@/app/shared-frontend/auth2/signup"

export default async function RegisterPage() {

    const rol = [
        {id: "dev", name: "Desarrollador"},
        {id: "manager", name: "Gerente"},
        {id: "leader", name: "Team coach"},
    ]

    return <Signup
        loginLink={"/login"}
        roles={rol}
    />
}
