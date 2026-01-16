import {URL_BACKEND} from "@/lib/definitions/definitions";
import {NextResponse} from "next/server"

export const DELETE = async (id_conversation:string) =>{

    const response = await fetch(`${URL_BACKEND}/conversations/${id_conversation}`, {
        method: 'DELETE',
        headers: {
            'Content-Type': 'application/json',
        },
    });

    if (!response.ok) {
        return NextResponse.error();
    }

    return NextResponse.json({message: 'Conversation deleted successfully'}, {status: 200});


}