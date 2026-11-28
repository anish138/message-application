
export function ChatListItem({ user }) {

    return (
        <div className="d-flex align-items-center p-3 border-bottom">

            {/* User Image */}
            <img
                src={user.image}
                alt={user.name}
                className="rounded-circle me-3"
                width="50"
                height="50"
            />

            {/* User Details */}
            <div className="flex-grow-1 overflow-hidden">

                <div className="d-flex justify-content-between">

                    <h6 className="mb-1 text-truncate">
                        {user.name}
                    </h6>

                    <small className="text-muted">
                        {user.time}
                    </small>

                </div>

                <div className="d-flex justify-content-between align-items-center">

                    <small className="text-muted text-truncate">
                        {user.message}
                    </small>

                    {user.unread > 0 && (
                        <span className="badge bg-success rounded-pill ms-2">
                            {user.unread}
                        </span>
                    )}

                </div>

            </div>

        </div>
    );
}
