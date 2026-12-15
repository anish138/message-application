import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { createContext,useState } from "react";

import {MainRoute} from "../auth/maineroute"
import { Login } from "../auth/login";
import { Register } from "../auth/register";
import { Password } from "../auth/password";

import { ChatLayout } from "../chat/chatlayout";
import { ChatList } from "../chat/sidebar/chatlist";
import { ChatListItem } from "../chat/sidebar/chatlistItem";
import { ChatWindow } from "../chat/conversation/chatwindow";
import { SearchUsers } from "../chat/sidebar/searchusers";
import { Sidebar } from "../chat/sidebar/sidebar";
import { SidebarHeader } from "../chat/sidebar/sidebarheader";
import { ChatHeader } from "../chat/conversation/chatheader";
import { MessageBubble } from "../chat/conversation/messagebubble";
import { MessageInput } from "../chat/conversation/messageInput";
import { MessageList } from "../chat/conversation/messageList";


export const LoginContext = createContext()

export function ChatRouter() {

    const [LoginUserId, setLoginUserId] = useState(() => localStorage.getItem("loggeduserid") || "")


    return (
        <div>
            <BrowserRouter>
                <LoginContext.Provider value={{ setLoginUserId, LoginUserId }}>
                    <Routes>
                        <Route path="/" element={<Navigate to="/mainroute" />} />

                        <Route path="/mainroute" element={<MainRoute />}>
                            <Route index element={<Login />} />
                            <Route path="login" element={<Login />} />
                            <Route path="register" element={<Register />} />
                            <Route path="password" element={<Password />} />
                        </Route>

                        <Route path="/chat" element={<ChatLayout />} />
                        <Route path="/chatlist" element={<ChatList />} />
                        <Route path="/chatlistitem" element={<ChatListItem />} />
                        <Route path="/chatwindow" element={<ChatWindow />} />
                        <Route path="/searchuser" element={<SearchUsers />} />
                        <Route path="/sidebar" element={<Sidebar />} />
                        <Route path="/sidebarheader" element={<SidebarHeader />} />
                        <Route path="/chatheader" element={<ChatHeader />} />
                        <Route path="/messagebuble" element={<MessageBubble />} />
                        <Route path="/messageinput" element={<MessageInput />} />
                        <Route path="/messagelist" element={<MessageList />} />
                    </Routes>
                </LoginContext.Provider>
            </BrowserRouter>
        </div>
    )


}