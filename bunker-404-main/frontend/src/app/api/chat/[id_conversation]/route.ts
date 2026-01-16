import {DELETE as deleteConversation} from "@/app/api/chat/[id_conversation]/services/delete";
import {ChatMessage} from "@/app/shared-frontend/chat/lib/definitions/definitions";
import {chatPost} from "@/app/api/chat/[id_conversation]/services/post";
import {NextResponse} from "next/server";
import {getSession} from "@/app/shared-frontend/auth2/lib/actions/auth";

export async function DELETE(
    request: Request,
    {params}: { params: Promise<{ id_conversation: string }> }
) {
    const {id_conversation} = await params;

    return await deleteConversation(id_conversation);
}

export async function POST(
    request: Request,
    {params}: { params: Promise<{ id_conversation: string }> }
) {

    const body: ChatMessage = await request.json();
    const {id_conversation} = await params;

    const user = await getSession()

    const res = await chatPost(id_conversation, body, user.uid); // funcion que realiza el post del mensaje

    return NextResponse.json(res, {status: 200});
}