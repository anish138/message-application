
import { ChatListItem } from "./chatlistItem";

const users = [
    {
        id: 1,
        name: "Rahul Sharma",
        message: "Hey! How are you?",
        time: "10:30 AM",
        image: "https://i.pravatar.cc/150?img=11",
        unread: 2
    },
    {
        id: 2,
        name: "Priya Singh",
        message: "Project complete ho gaya?",
        time: "09:45 AM",
        image: "https://i.pravatar.cc/150?img=5",
        unread: 1
    },
    {
        id: 3,
        name: "Amit Kumar",
        message: "Send me the documents.",
        time: "Yesterday",
        image: "https://i.pravatar.cc/150?img=13",
        unread: 0
    },
    {
        id: 4,
        name: "Neha Verma",
        message: "Thank you!",
        time: "Yesterday",
        image: "https://i.pravatar.cc/150?img=9",
        unread: 0
    }
];

export function ChatList() {

    return (
        <div className="flex-grow-1 overflow-auto">

            {users.map((user) => (
                <ChatListItem
                    key={user.id}
                    user={user}
                />
            ))}

        </div>
    );
}
