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

            <div className=" rounded-circle bg-primary text-white d-flex align-items-center justify-content-center me-3"
                style={{
                    width: "50px",
                    height: "50px"
                }}
            >

                {user?.name?.charAt(0)?.toUpperCase()}

            </div>


            {/* User Details */}
            <div className="flex-grow-1 overflow-hidden">

                <h6 className="mb-1 text-truncate">
                    {user?.name}
                </h6>

                <small className="text-muted">
                    {isOnline ? (<i className="text-primary">Online</i>) : (<i className="text-secondary"> @{user?.username}</i>)}
                </small>

            </div>

        </button>
    );
}
