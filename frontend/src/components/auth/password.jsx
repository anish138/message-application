import { Link } from "react-router-dom";

export function Password() {
    
    return (
        <div className="container-fluid min-vh-100 d-flex justify-content-center align-items-center bg-light">

            <div className="card shadow border-0 p-4" style={{ width: "100%", maxWidth: "420px" }}>

                <div className="card-body">

                    <div className="text-center mb-4">
                        <h2 className="fw-bold text-primary">Forgot Password?</h2>
                        <p className="text-muted">
                            Enter your registered email to reset your password.
                        </p>
                    </div>

                    <form>

                        {/* Email */}
                        <div className="mb-4">
                            <label className="form-label fw-semibold">
                                Email Address
                            </label>

                            <input
                                type="email"
                                className="form-control"
                                placeholder="Enter your registered email"
                            />
                        </div>

                        {/* Submit Button */}
                        <button
                            type="submit"
                            className="btn btn-primary w-100 py-2"
                        >
                            Send Reset Link
                        </button>

                    </form>

                    <div className="text-center mt-4">
                        <Link
                            to="/mainroute/login"
                            className="text-decoration-none fw-semibold"
                        >
                            Back to Login
                        </Link>
                    </div>

                </div>
            </div>
        </div>
    );
}
