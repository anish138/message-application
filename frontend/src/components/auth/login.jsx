
import { useFormik } from "formik";
import axios from "axios";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import { useState } from "react";

export function Login() {


    const [eye, setEye] = useState(false)
    const [loadding, setLoadding] = useState(false)

    const navigate = useNavigate()

    const formik = useFormik({
        initialValues: {
            email: "",
            password: ""
        },

        onSubmit: async (values, { resetForm }) => {

            try {

                setLoadding(true)

                const response = await axios.post("http://localhost:3030/users", values, { withCredentials: true });

                resetForm();

                useNavigate("/register");

            } catch (error) {

                console.log(error.response?.data || error.message);

            }
            finally{
                setLoadding(true)
            }
        }
    });

    return (
        <div className="container-fluid min-vh-100 d-flex justify-content-center align-items-center bg-light">

            <div className="card shadow border-0 p-4" style={{ width: "100%", maxWidth: "420px" }}>

                <div className="card-body">

                    <div className="text-center mb-4">
                        <h2 className="fw-bold text-primary">Welcome Back</h2>
                        <p className="text-muted">Login to your account</p>
                    </div>

                    <form onSubmit={formik.handleSubmit}>

                        {/* Email */}
                        <div className="mb-3">
                            <label className="form-label fw-semibold">
                                Email Address
                            </label>

                            <input
                                type="email"
                                name="email"
                                className="form-control"
                                placeholder="Enter your email"
                                value={formik.values.email}
                                onChange={formik.handleChange}
                                required
                            />
                        </div>

                        {/* Password */}
                        <div className="mb-3">
                            <label className="form-label fw-semibold ">
                                Password
                            </label>

                            <div className="input-group">
                                <input
                                    type={`${eye ? "text" : "password"}`}
                                    name="password"
                                    className="form-control "
                                    placeholder="Enter your password"
                                    value={formik.values.password}
                                    onChange={formik.handleChange}
                                    required
                                />
                                <span className={`input-group-text ${eye ? "bi bi-eye" : "bi bi-eye-slash-fill"}`} onClick={() => setEye(!eye)} role="button"></span>
                            </div>

                        </div>

                        {/* Remember Me */}
                        <div className="d-flex justify-content-between align-items-center mb-4">

                            <div className="form-check">
                                <input
                                    type="checkbox"
                                    className="form-check-input"
                                    id="remember"
                                />

                                <label className="form-check-label" htmlFor="remember">
                                    Remember me
                                </label>
                            </div>

                            <Link to="/mainroute/password" className="text-decoration-none">
                                Forgate Passsword
                            </Link>

                        </div>

                        {/* Login Button */}
                        <button
                            type="submit"
                            className="btn btn-primary w-100 py-2"

                        >
                            Login
                        </button>

                    </form>

                    <div className="text-center mt-4">
                        <span className="text-muted">Don't have an account? </span>

                        <Link to="/mainroute/register" className="text-decoration-none fw-semibold">
                            Register
                        </Link>
                    </div>

                </div>
            </div>
        </div>
    );
}
