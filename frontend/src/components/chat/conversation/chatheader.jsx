
export function ChatHeader({ user }) {

    return (
        <div className="d-flex justify-content-between align-items-center p-3 bg-white border-bottom">

            {/* User Profile */}
            <div className="d-flex align-items-center gap-3">

                <img
                    src={user.image}
                    alt={user.name}
                    className="rounded-circle"
                    width="45"
                    height="45"
                />

                <div>
                    <h6 className="mb-0">{user.name}</h6>
        
                    <small className={user.status === "Online" ? "text-success" : "text-muted"}>
                        {user.status}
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
