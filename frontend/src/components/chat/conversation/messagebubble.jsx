
export function MessageBubble({ message }) {

    const isMe = message.sender === "me";

    return (
        <div className={`d-flex ${isMe ? "justify-content-end" : "justify-content-start"}`}>

            <div
                className={`p-3 rounded-3 shadow-sm ${
                    isMe
                        ? "bg-success-subtle"
                        : "bg-white"
                }`}
                style={{ maxWidth: "75%" }}
            >

                <div className="text-break">
                    {message.text}
                </div>

                <div className="d-flex justify-content-end align-items-center gap-1 mt-1">

                    <small className="text-muted">
                        {message.time}
                    </small>

                    {isMe && (
                        <i className="bi bi-check2-all text-primary"></i>
                    )}

                </div>

            </div>

        </div>
    );
}
