

import { MessageBubble } from "./messagebubble";

export function MessageList({ messages }) {

    return (
        <div className="flex-grow-1 overflow-auto p-3">

            <div className="d-flex flex-column gap-3">

                {messages.map((message) => (

                    <MessageBubble
                        key={message.id}
                        message={message}
                    />

                ))}

            </div>

        </div>
    );
}
