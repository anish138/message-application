import { socket } from "../../socket/socket";
import API from "../../api/axiosinstance";
import { useState, useEffect } from "react";
import { Sidebar } from "./sidebar/sidebar";
import { ChatWindow } from "./conversation/chatwindow";


const initialMessages = {
    1: [
        {
            id: 1,
            text: "Hello Anish! How are you?",
            time: "10:30 AM",
            sender: "other"
        },
        {
            id: 2,
            text: "I am good. What about you?",
            time: "10:31 AM",
            sender: "me"
        }
    ],

    2: [
        {
            id: 3,
            text: "Hey Anish!",
            time: "09:45 AM",
            sender: "other"
        },
        {
            id: 4,
            text: "How is your project going?",
            time: "09:46 AM",
            sender: "other"
        }
    ],

    3: [
        {
            id: 5,
            text: "Send me the documents.",
            time: "Yesterday",
            sender: "other"
        }
    ],

    4: []
};

export function ChatLayout() {

    const [users, setUsers] = useState([]);

    console.log(users)

    const [selectedUser, setSelectedUser] = useState(users);

    const [conversations, setConversations] = useState(initialMessages);


    useEffect(() => {
        const fetchUsers = async () => {

            try {
                const response = await API.get("/users");
                setUsers(response?.data?.users);
                console.log(response?.data?.users)
            }
            catch (error) {
                console.log(error?.response?.data?.messages)
            }
        };
        fetchUsers();
    }, []);

    // Send Message
    const sendMessage = (text) => {

        const newMessage = {
            id: Date.now(),
            text: text,
            time: new Date().toLocaleTimeString([], {
                hour: "2-digit",
                minute: "2-digit"
            }),
            sender: "me"
        };

        setConversations((prev) => ({
            ...prev,

            [selectedUser?.id]: [
                ...(prev[selectedUser?.id] || []),
                newMessage
            ]
        }));

    };

    return (
        <div className="container-fluid vh-100 bg-light p-0">

            <div className="row g-0 h-100">

                {/* Sidebar */}
                <div className="col-md-4 col-lg-4 col-xl-3 border-end bg-white">

                    <Sidebar
                        users={users}
                        selectedUser={selectedUser}
                        onSelectUser={setSelectedUser}
                    />

                </div>

                {/* Chat Window */}
                <div className="col-md-8 col-lg-8 col-xl-9">

                    <ChatWindow
                        selectedUser={selectedUser}
                        messages={conversations[selectedUser?.id] || []}
                        onSendMessage={sendMessage}
                    />

                </div>

            </div>

        </div>
    );
}