
import { ChatListItem } from "./chatlistItem";

export function ChatList({ users, selectedUser, onSelectUser }) {

    return (
        <div className="flex-grow-1 overflow-auto">

            {users.map((user) => (

                <ChatListItem
                    key={user.id}
                    user={user}
                    active={selectedUser.id === user.id}
                    onClick={() => onSelectUser(user)}
                />

            ))}

        </div>
    );
}
