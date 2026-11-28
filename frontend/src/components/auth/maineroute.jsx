
import { Outlet, Link } from "react-router-dom";

export function MainRoute() {
    return (
        <div>

            <nav className="navbar navbar-expand-lg navbar-dark bg-primary">
                <div className="container">

                    <Link className="navbar-brand fw-bold" to="/">
                        ChatApp
                    </Link>

                    <div className="ms-auto d-flex gap-3">

                        <Link
                            to="login"
                            className="btn btn-outline-light"
                        >
                            Login
                        </Link>

                        <Link
                            to="register"
                            className="btn btn-light text-primary"
                        >
                            Register
                        </Link>

                    </div>

                </div>
            </nav>

            <Outlet />

        </div>
    );
}
