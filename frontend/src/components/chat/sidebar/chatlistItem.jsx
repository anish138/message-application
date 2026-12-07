
export function ChatListItem({ user, active, onClick }) {

    return (
        <button
            type="button"
            onClick={onClick}
            className={`d-flex align-items-center w-100 p-3 border-0 border-bottom text-start ${
                active ? "bg-light" : "bg-white"
            }`}
        >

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

                <h6 className="mb-1 text-truncate">
                    {user.name}
                </h6>

                <small className="text-muted">
                    {user.status}
                </small>

            </div>

            {active && (
                <i className="bi bi-check-circle-fill text-success"></i>
            )}

        </button>
    );
}
