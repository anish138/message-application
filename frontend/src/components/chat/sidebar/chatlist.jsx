
import { ChatListItem } from "./chatlistItem";
import ChatContext from "../chatlayout";
import { useContext } from "react";


export function ChatList() {

    const { users, selectedUser, handleSelectUser, LoginUserId, searchuser, isSearching } = useContext(ChatContext)

    const data = users.filter(data => data._id !== LoginUserId)

    const displayUsers = isSearching ? searchuser : data;

    return (
        <div className="flex-grow-1 overflow-auto">

            {displayUsers.length > 0 ? (

                displayUsers.map(user => (

                    <ChatListItem
                        key={user._id}
                        user={user}
                        active={selectedUser?._id === user._id}
                        onClick={() => handleSelectUser(user)}
                    />

                ))

            ) : (

                <p className="text-center text-muted p-3">
                    No users found
                </p>

            )}

        </div>
    );
}
