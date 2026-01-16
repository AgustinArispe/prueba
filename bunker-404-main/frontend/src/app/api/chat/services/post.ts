import {URL_BACKEND} from "@/lib/definitions/definitions";
import {Conversation} from "@/app/shared-frontend/chat/lib/definitions/definitions";

export const post = async () =>{

    const requestBody: {
        sender_uid: string,
        reciever_uid: string,
        reciever_name: string,
    } = {
        sender_uid: "user_123",
        reciever_uid: "bot456",
        reciever_name: "ChatBot",
    }


    const response = await fetch(`${URL_BACKEND}/conversations`, {
        method: "POST",
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(requestBody),
    })

    if (!response.ok) {
        const error = await response.text();
        throw new Error(`Error creating conversation: ${error}`);
    }

    const data:Conversation = await response.json();
    return data.id_conversation;

}