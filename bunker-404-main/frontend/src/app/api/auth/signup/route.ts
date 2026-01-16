import {ISystemUserAuthWithToken, IUserRegisterForm} from "@/app/shared-frontend/auth2/lib/definitions";
import {NextResponse} from "next/server";

export async function POST(request: Request) {
    const userReq: IUserRegisterForm = await request.json();

    const userRes : ISystemUserAuthWithToken = {
        idToken: "",
        refreshToken: "",
        expiresIn: 0,
        uid: "emp_11",
        email: userReq.email,
        userData: {
            id: "emp_11",
            email: userReq.email,
            password: userReq.password,
            name: "Juan Pérez",
            department: "IT",
            position: "Dev"
        }
    }

    return NextResponse.json({...userRes}, {
        status: 201,
        headers: {
            'Content-Type': 'application/json',
        }
    });

}
