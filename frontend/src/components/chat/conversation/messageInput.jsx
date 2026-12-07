
import { useState } from "react";

export function MessageInput({ onSend }) {

    const [message, setMessage] = useState("");

    const handleSubmit = (e) => {

        e.preventDefault();

        if (!message.trim()) return;

        onSend(message);

        setMessage("");

    };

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
