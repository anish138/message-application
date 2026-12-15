

export function SearchUsers() {


    

    return (
        <div className="p-3 border-bottom">

            <div className="input-group">

                <span className="input-group-text bg-light border-end-0">
                    <i className="bi bi-search"></i>
                </span>

                <input
                    type="text"
                    className="form-control bg-light border-start-0"
                    placeholder="Search users..."
                />

            </div>

        </div>
    );
}
