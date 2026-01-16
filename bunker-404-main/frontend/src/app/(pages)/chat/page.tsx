import React from 'react';
import {ChatHome} from "@/app/shared-frontend/chat/chat_home/chat_list_page";
import {getConversations} from "@/lib/actions/chat/get/get_conversations_actions";

const HomeChatPage = async () =>{
    const conversations = await getConversations();
    return <ChatHome conversations={conversations}/>
}

export default HomeChatPage;