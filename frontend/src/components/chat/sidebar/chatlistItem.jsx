import { useContext } from "react";
import ChatContext from "../chatlayout";

export function ChatListItem({ user, active, onClick }) {

    const { onlineusers } = useContext(ChatContext)

    const isOnline = onlineusers.includes(user._id)

    return (
        <button
            type="button"
            onClick={onClick}
            className={`d-flex align-items-center w-100 p-3 border-0 border-bottom text-start ${active ? "bg-light" : "bg-white"
                }`}
        >


            <div
                className="rounded-circle bg-primary text-white d-flex align-items-center justify-content-center me-3 flex-shrink-0"
                style={{
                    width: "50px",
                    height: "50px",
                    border: isOnline ? "3px solid #0b0d88" : "3px solid transparent",
                    boxShadow: isOnline ? "0 0 0 3px rgba(34, 197, 94, 0.2)" : "none",
                    transition: "all 0.3s ease"
                }}
            >
                {user?.name?.charAt(0)?.toUpperCase()}
            </div>




            {/* User Details */}
            <div className="flex-grow-1 overflow-hidden ">

                <h6 className="mb-1 text-truncate">
                    {user?.name}
                </h6>

                {user?.matchedMessages?.length > 0 && (

                    <p className="mb-0 text-muted small text-truncate">

                        {user.matchedMessages[0].content}

                    </p>

                )}

            </div>

        </button>
    );
}
