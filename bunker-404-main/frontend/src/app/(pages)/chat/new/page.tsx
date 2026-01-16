import {redirect} from "next/navigation";

import {post} from "@/app/api/chat/services/post";

const NewChatPage = async () => {


    const id_conversation = await post();

    return redirect(`/chat/${id_conversation}`)

}

export default NewChatPage;