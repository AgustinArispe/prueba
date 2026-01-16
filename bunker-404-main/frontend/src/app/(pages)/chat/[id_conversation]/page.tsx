import React from 'react';
import {ChatDetails} from "@/app/shared-frontend/chat/chat_details/chat_details_page";
import {getMesagges} from "@/lib/actions/chat/id/get/get_mesagges_action";

const DetailsChatPage = async ({params}: { params: Promise<{ id_conversation: string }> }) =>{
    const { id_conversation } = await params; // obtiene el parametro de la URL
    const messages = await getMesagges(id_conversation)
    return <React.Fragment>
        <ChatDetails id_conversation={id_conversation} messages={messages} />
    </React.Fragment>

}

export default DetailsChatPage;