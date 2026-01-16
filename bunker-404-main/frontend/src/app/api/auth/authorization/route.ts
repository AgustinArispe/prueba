import {NextResponse} from "next/server";
import {ISystemEmpleadoAuthWithToken} from "@/lib/definitions/Empleado";
import {Permission, Role, RolePermissions} from "@/lib/config/permission";

export async function POST(request: Request) {

    const {permissions, user}: {permissions: Permission[], user: ISystemEmpleadoAuthWithToken} = await request.json();

    if (!permissions || !user) {
        return NextResponse.json({error: "Permission and user are required"}, {status: 400});
    }

    const role: Role = (user.userData.rol.toLowerCase() || "desarrollador") as Role

    if (!RolePermissions[role]) {
        return NextResponse.json({message: "Role not found"}, {status: 404});
    }

    if (permissions.length === 0) {
        return NextResponse.json({message: "No permissions provided"}, {status: 400});
    }

    if (!Array.isArray(permissions)) {
        return NextResponse.json({message: "Permission must be an array"}, {status: 400});
    }

    const validPermissions = new Set<string>();

    permissions.forEach((permission: Permission) => {
        const permissionLower = permission.toLowerCase() as Permission;
        const isValidPermission = RolePermissions[role].includes(permissionLower);
        if(isValidPermission) {
            validPermissions.add(permissionLower);
        }
    })

    return NextResponse.json({data: Array.from(validPermissions)}, {status: 200});
}
