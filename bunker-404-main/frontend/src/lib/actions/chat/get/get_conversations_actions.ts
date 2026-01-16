import {Conversation} from "@/app/shared-frontend/chat/lib/definitions/definitions"

import {URL_BACKEND} from '@/lib/definitions/definitions';

export const getConversations = async (): Promise<Conversation[]> =>{

    const response = await fetch(`${URL_BACKEND}/conversations/`, {

        method: "GET",
        headers: {
            'Content-Type': 'application/json',
        },
    })

    if (!response.ok) {
        const error = await response.text()
        throw new Error(error);
    }

    // Parse the server response
    const conversations: Conversation[] = await response.json();

    return conversations;
}