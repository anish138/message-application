
import { useFormik } from "formik";
import axios from "axios";
import { useState } from "react";
import { Link } from "react-router-dom";


export function Register() {

    const [eye, setEye] = useState(false)


    const formik = useFormik({
        initialValues: {
            name: "",
            username: "",
            email: "",
            password: ""
        },

        onSubmit: async (values, { resetForm }) => {

            try {

                const response = await axios.post("http://localhost:3030/register", values);

                resetForm();

            } catch (error) {

                console.log(error.response?.data || error.message);

            }

        }
    });

    return (
        <div className="container-fluid min-vh-100 d-flex justify-content-center align-items-center bg-light py-4">

            <div className="card shadow border-0 p-4" style={{ width: "100%", maxWidth: "450px" }}>

                <div className="card-body">

                    <div className="text-center mb-4">
                        <h2 className="fw-bold text-primary">Create Account</h2>
                        <p className="text-muted">Register to get started</p>
                    </div>

                    <form onSubmit={formik.handleSubmit}>

                        {/* Full Name */}
                        <div className="mb-3">
                            <label className="form-label fw-semibold">
                                Full Name
                            </label>

                            <input
                                type="text"
                                name="name"
                                className="form-control"
                                placeholder="Enter your full name"
                                value={formik.values.name}
                                onChange={formik.handleChange}
                                required
                            />
                        </div>

                        {/* Username */}
                        <div className="mb-3">
                            <label className="form-label fw-semibold">
                                Username
                            </label>

                            <input
                                type="text"
                                name="username"
                                className="form-control"
                                placeholder="Choose a username"
                                value={formik.values.username}
                                onChange={formik.handleChange}
                                required
                            />
                        </div>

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
                        <div className="mb-4">
                            <label className="form-label fw-semibold">
                                Password
                            </label>

                            <div className="input-group">
                                <input
                                    type={`${eye ? "text" : "password"}`}
                                    name="password"
                                    className="form-control"
                                    placeholder="Create a password"
                                    value={formik.values.password}
                                    onChange={formik.handleChange}
                                    required
                                />
                                <span className={`input-group-text ${eye ? "bi bi-eye" : "bi bi-eye-slash-fill"}`} onClick={() => setEye(!eye)} role="button"></span>
                            </div>
                        </div>

                        {/* Register Button */}
                        <button
                            type="submit"
                            className="btn btn-primary w-100 py-2"
                        >
                            Create Account
                        </button>

                    </form>

                    <div className="text-center mt-4">
                        <span className="text-muted">
                            Already have an account?{" "}
                        </span>

                        <Link
                            to="/mainroute/login"
                            className="text-decoration-none fw-semibold"
                        >
                            Login
                        </Link>
                    </div>

                </div>
            </div>
        </div>
    );
}
