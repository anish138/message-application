
import { useContext } from "react";
import ChatContext from "../chatlayout";


export function ChatHeader() {

    const { selectedUser, onlineusers } = useContext(ChatContext)

    return (
        <div className="d-flex justify-content-between align-items-center p-3 bg-white border-bottom">

            {/* User Profile */}
            <div className="d-flex align-items-center gap-3">

                <div className=" rounded-circle bg-primary text-white d-flex align-items-center justify-content-center me-3"
                    style={{
                        width: "50px",
                        height: "50px"
                    }}
                >

                    {selectedUser?.name?.charAt(0)?.toUpperCase()}

                </div>

                <div>
                    <h6 className="mb-0">{selectedUser?.name}</h6>

                    <small className={onlineusers.includes(selectedUser?._id)
                        ? "text-primary"
                        : "text-secondary"
                    }>
                        {onlineusers.includes(selectedUser?._id)
                            ? "Online"
                            : "Offline"
                        }
                    </small>
                </div>

            </div>

            {/* Header Actions */}
            <div className="d-flex gap-2">

                <button className="btn btn-light">
                    <i className="bi bi-search"></i>
                </button>

                <button className="btn btn-light">
                    <i className="bi bi-three-dots-vertical"></i>
                </button>

            </div>

        </div>
    );
}
