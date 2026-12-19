import API from "../../api/axiosinstance";
import { useEffect, useState, createContext, useContext } from "react";
import { Sidebar } from "./sidebar/sidebar";
import { ChatWindow } from "./conversation/chatwindow";
import { LoginContext } from "../routes/approuter";
import socket from "../../socket/socket";

const ChatContext = createContext();

export default ChatContext;

export function ChatLayout() {

    const { LoginUserId } = useContext(LoginContext);

    const [users, setUsers] = useState([]);

    const [selectedUser, setSelectedUser] = useState(null);

    const [currentChat, setCurrentChat] = useState(null);

    const [messages, setMessages] = useState([]);

    const [apiupdate, setApiUpdate] = useState(true);

    const [onlineusers, setOnlineusers] = useState([]);

    const [searchuser, setsearchuser] = useState([]);

    const [isSearching, setIsSearching] = useState(false);

    const [allMessages, setAllMessages] = useState([]);

    // Load Users

    const fetchUsers = async () => {

        try {

            const response = await API.get("/users");

            setUsers(response.data?.data);

        }
        catch (error) {

            console.log(error);

        }
    };

    // User Select

    const handleSelectUser = async (user) => {

        try {

            setSelectedUser(user);

            const response = await API.post("/chat", { receiverId: user._id });

            setCurrentChat(response.data.data);

        }
        catch (error) {

            if (error.response?.status === 400) {

                alert(error.response.data.message);

            }
            else {
                alert("server error");
            }

        }

    };

    // Load Messages

    useEffect(() => {

        if (!currentChat?._id) return;

        const fetchMessages = async () => {

            try {

                const response = await API.get(`/msg/${currentChat._id}`);

                setMessages(response.data.data);

            }
            catch (error) {

                console.log(error);

            }

        };

        fetchMessages();

    }, [currentChat, apiupdate]);

    // Send Message

    const sendMessage = async (text) => {

        try {

            if (!currentChat?._id) return;

            const response = await API.post("/msg",
                {
                    conversationid: currentChat._id,
                    content: text,
                    type: "text"
                }
            );

            setMessages((prev) => [...prev, response.data.data]);

        }
        catch (error) {

            console.log(error);

        }

    };


    const fetchAllMessages = async () => {
        try {
            const response = await API.get("/msg");

            setAllMessages(response.data.data);

        } catch (error) {
            console.log(error);
        }
    };



    useEffect(() => {

        if (!LoginUserId) return;

        socket.connect();

        const handleConnect = () => {

            console.log("Socket Connected", socket.id);

            fetchUsers();

            fetchAllMessages();

            socket.emit("join", LoginUserId);

        };

        socket.on("connect", handleConnect);

        return () => {

            socket.off("connect", handleConnect);

            socket.disconnect();

        };

    }, [LoginUserId]);



    useEffect(() => {

        const handleReceiveMessage = (message) => {

            console.log("Message Received", message);

            setMessages((prev) => [...prev, message]);

        };

        socket.on("receive-message", handleReceiveMessage);

        return () => {

            socket.off("receive-message", handleReceiveMessage);

        };

    }, []);


    useEffect(() => {

        const handleonlineusers = (users) => {

            setOnlineusers(users)
        }

        socket.on("online-users", handleonlineusers)

        return () => {
            socket.off("online-users", handleonlineusers)
        }
    })

    return (

        <div className="container-fluid vh-100 bg-light p-0">

            <ChatContext.Provider value={{ users, selectedUser, currentChat, messages, sendMessage, handleSelectUser, LoginUserId, setApiUpdate, onlineusers, searchuser, setsearchuser, isSearching, setIsSearching,allMessages }} >

                <div className="row g-0 h-100">

                    <div className="col-md-4 col-lg-4 col-xl-3 border-end bg-white">

                        <Sidebar />

                    </div>

                    <div className="col-md-8 col-lg-8 col-xl-9">

                        <ChatWindow />

                    </div>

                </div>

            </ChatContext.Provider>

        </div>

    );
}