
export function SidebarHeader() {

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
                    <h6 className="mb-0">Anish Sahu</h6>
                    <small className="text-success">Online</small>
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
