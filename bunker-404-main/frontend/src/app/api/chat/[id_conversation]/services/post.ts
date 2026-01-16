import {ChatMessage} from "@/app/shared-frontend/chat/lib/definitions/definitions";

import {URL_AGENT, URL_BACKEND} from "@/lib/definitions/definitions";

interface MessageCreate {
    message: string;
    sender: "user" | "bot";
}

interface MessageAgent {
    user_id: string;
    message: string;
    conv_id: string;
}

const postBackend = async (id_conversation: string, message: MessageCreate) =>{

    const response = await fetch(`${URL_BACKEND}/conversations/${id_conversation}/messages`, {
        method: "POST",
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(message),
    })

    if (!response.ok) {
        const error = await response.text()
        throw new Error(error);
    }

    const data : ChatMessage = await response.json();
    return data;

}

const postAgent = async (message: MessageAgent):Promise<ChatMessage> =>{
    const response = await fetch(`${URL_AGENT}/chat`, {
        method: "POST",
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(message),
    })
    if (!response.ok) {
        const error = await response.text()
        throw new Error(error);
    }
    const data : {reply:string} = await response.json();
    return {
        message: data.reply,
        sender: "bot",
        timestamp: new Date().toISOString(),
    };
}


export const chatPost = async (id_conversation: string, userMessage: ChatMessage, id_user: string): Promise<ChatMessage> => {


    const userMessageCreate = postBackend(id_conversation, {
        message: userMessage.message,
        sender: userMessage.sender
    });

    const botMessage = postAgent({
        user_id: id_user,
        message: userMessage.message,
        conv_id: id_conversation
    });

    const [, botMessageResponse] = await Promise.all([userMessageCreate, botMessage]);

    postBackend(id_conversation, {
        message: botMessageResponse.message,
        sender: botMessageResponse.sender
    }).catch((error) => {
        throw new Error(error);
    })

    return botMessageResponse;

};