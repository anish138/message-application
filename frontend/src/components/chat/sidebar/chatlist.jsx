
import { ChatListItem } from "./chatlistItem";
import ChatContext from "../chatlayout";
import { useContext } from "react";


export function ChatList() {

    const { users, selectedUser, handleSelectUser, LoginUserId } = useContext(ChatContext)

    const data = users.filter(data => data._id !== LoginUserId)

    return (
        <div className="flex-grow-1 overflow-auto">

            {data.map((user) => (


                <ChatListItem
                    key={user?._id}
                    user={user}
                    active={selectedUser?._id === user?._id}
                    onClick={() => handleSelectUser(user)}
                />

            ))}

        </div>
    );
}
