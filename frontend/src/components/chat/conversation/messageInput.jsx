
import { useEffect, useState } from "react";
import { useContext } from "react";
import ChatContext from "../chatlayout";
import socket from "../../../socket/socket";

export function MessageInput() {

    const { sendMessage } = useContext(ChatContext);

    const [message, setMessage] = useState("");


    const handleSubmit = (e) => {

        e.preventDefault();

        if (!message.trim()) return;

        sendMessage(message);

        setMessage("");
        
    };

    socket.emit("user-type",)

    return (
        <div className="p-3 bg-white border-top">

            <form
                onSubmit={handleSubmit}
                className="d-flex align-items-center gap-2"
            >

                {/* Attachment */}
                <button
                    type="button"
                    className="btn btn-light"
                    title="Attachment"
                >
                    <i className="bi bi-paperclip fs-5"></i>
                </button>

                {/* Message Input */}
                <input
                    type="text"
                    className="form-control rounded-pill"
                    placeholder="Type a message..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                />

                {/* Send Button */}
                <button
                    type="submit"
                    className="btn btn-primary rounded-circle"
                    title="Send Message"
                >
                    <i className="bi bi-send"></i>
                </button>

            </form>

        </div>
    );
}
