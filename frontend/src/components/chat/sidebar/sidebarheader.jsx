import { createContext } from "react";
import ChatContext from "../chatlayout";
import { useContext } from "react";


export function SidebarHeader() {

    const {users,LoginUserId} = useContext(ChatContext)

    const username = users.find(user=> user?._id === LoginUserId)

    



    return (
        <div className="d-flex justify-content-between align-items-center p-3 border-bottom bg-light">

            {/* Profile */}
            <div className="d-flex align-items-center gap-2">

                <img
                    src="https://i.pravatar.cc/150?img=12"
                    alt="Profile"
                    className="rounded-circle"
                    width="45"
                    height="45"
                />

                <div>
                    <h6 className="mb-0">{username?.name}</h6>
                </div>

            </div>

            {/* Actions */}
            <div className="d-flex gap-3">

                <button className="btn btn-light" title="Settings">
                    <i className="bi bi-gear"></i>
                </button>

                <button className="btn btn-light" title="Logout">
                    <i className="bi bi-box-arrow-right"></i>
                </button>

            </div>

        </div>
    );
}
