

import { ChatHeader } from "./chatheader";
import { MessageList } from "./messageList";
import { MessageInput } from "./messageInput";

import { useContext } from "react";
import ChatContext from "../chatlayout";

export function ChatWindow() {

    const {selectedUser} = useContext(ChatContext)

    if (!selectedUser) {
        return (
            <div className="h-100 d-flex justify-content-center align-items-center">
                <h5 className="text-muted">
                    Select a conversation to start chatting.
                </h5>
            </div>
        );
    }

    return (
        <div className="d-flex flex-column vh-100 bg-light">

            <ChatHeader  />

            <MessageList  />

            <MessageInput/>

        </div>
    );
}