import {URL_BACKEND} from '@/lib/definitions/definitions';
import {ChatMessage, Conversation} from "@/app/shared-frontend/chat/lib/definitions/definitions";

export const getMesagges = async (id_conversations: string): Promise<ChatMessage[]> => {
    const response = await fetch(`${URL_BACKEND}/conversations/${id_conversations}`, {
        method: 'GET',
        headers: {
            'Content-Type': 'application/json',
        }
    });

    if (!response.ok) {
        throw new Error(`Error fetching conversations: ${response.statusText}`);
    }

    const data: Conversation = await response.json();
    return data.messages || [];
}