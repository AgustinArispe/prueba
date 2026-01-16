import {TemaInteraccion} from "@/lib/definitions/TemaInteraccion";

export interface Conversation{
    id_conversation: string;
    sender_uid: string;
    reciever_uid: string;
    reciever_name: string;
    last_message: ChatMessage;
    tema_iteracciones: TemaInteraccion[];
}

export interface ChatMessage {
    message: string;
    timestamp: string;
    sender: "user" | "bot";
}