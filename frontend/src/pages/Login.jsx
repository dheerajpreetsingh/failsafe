import { useState } from "react";

import api from "../api/axios";


function Login() {

    const [username, setUsername] = useState("");

    const [password, setPassword] = useState("");

    const [error, setError] = useState("");

    const [loading, setLoading] = useState(false);


    // ==================================================
    // HANDLE LOGIN
    // ==================================================

    const handleLogin = async (event) => {

        event.preventDefault();

        try {

            setLoading(true);

            setError("");

            const response = await api.post(
                "/login",
                {
                    username,
                    password,
                }
            );

            localStorage.setItem(
                "access_token",
                response.data.access_token
            );

            window.location.href =
                "/dashboard";

        } catch (error) {

            console.error(error);

            setError(
                "Invalid username or password"
            );

        } finally {

            setLoading(false);
        }
    };


    return (

        <div
            style={{
                minHeight: "100vh",

                display: "flex",

                alignItems: "center",

                justifyContent: "center",

                padding: "40px",

                background:
                    "linear-gradient(to bottom right, #eff6ff, #f8fafc)",
            }}
        >

            {/* ====================================== */}
            {/* LOGIN CARD */}
            {/* ====================================== */}

            <form
                onSubmit={handleLogin}

                style={{
                    width: "100%",

                    maxWidth: "460px",

                    background:
                        "rgba(255,255,255,0.85)",

                    backdropFilter:
                        "blur(14px)",

                    border:
                        "1px solid #e5e7eb",

                    borderRadius: "28px",

                    padding: "50px",

                    boxShadow:
                        "0 10px 40px rgba(0,0,0,0.08)",
                }}
            >

                {/* ================================== */}
                {/* BRANDING */}
                {/* ================================== */}

                <div
                    style={{
                        textAlign: "center",

                        marginBottom: "40px",
                    }}
                >

                    <h1
                        style={{
                            fontSize: "48px",

                            fontWeight: "800",

                            color: "#2563eb",

                            letterSpacing: "2px",

                            marginBottom: "10px",
                        }}
                    >
                        FAILSAFE
                    </h1>


                    <p
                        style={{
                            color: "#64748b",

                            fontSize: "16px",

                            lineHeight: "1.6",
                        }}
                    >
                        AI-Powered Student Risk
                        Detection &
                        Intervention Platform
                    </p>

                </div>


                {/* ================================== */}
                {/* USERNAME */}
                {/* ================================== */}

                <div
                    style={{
                        marginBottom: "20px",
                    }}
                >

                    <label
                        style={{
                            display: "block",

                            marginBottom: "8px",

                            fontWeight: "600",

                            color: "#334155",
                        }}
                    >
                        Username
                    </label>

                    <input
                        type="text"

                        placeholder="Enter username"

                        value={username}

                        onChange={(e) =>
                            setUsername(
                                e.target.value
                            )
                        }

                        style={{
                            width: "100%",

                            padding:
                                "16px 18px",

                            border:
                                "1px solid #cbd5e1",

                            borderRadius: "14px",

                            fontSize: "16px",

                            background: "white",

                            transition:
                                "all 0.2s ease",
                        }}
                    />

                </div>


                {/* ================================== */}
                {/* PASSWORD */}
                {/* ================================== */}

                <div
                    style={{
                        marginBottom: "24px",
                    }}
                >

                    <label
                        style={{
                            display: "block",

                            marginBottom: "8px",

                            fontWeight: "600",

                            color: "#334155",
                        }}
                    >
                        Password
                    </label>

                    <input
                        type="password"

                        placeholder="Enter password"

                        value={password}

                        onChange={(e) =>
                            setPassword(
                                e.target.value
                            )
                        }

                        style={{
                            width: "100%",

                            padding:
                                "16px 18px",

                            border:
                                "1px solid #cbd5e1",

                            borderRadius: "14px",

                            fontSize: "16px",

                            background: "white",

                            transition:
                                "all 0.2s ease",
                        }}
                    />

                </div>


                {/* ================================== */}
                {/* ERROR */}
                {/* ================================== */}

                {
                    error && (

                        <div
                            style={{
                                background:
                                    "#fee2e2",

                                color: "#dc2626",

                                padding:
                                    "14px 16px",

                                borderRadius:
                                    "12px",

                                marginBottom:
                                    "20px",

                                fontSize:
                                    "14px",
                            }}
                        >
                            {error}
                        </div>
                    )
                }


                {/* ================================== */}
                {/* BUTTON */}
                {/* ================================== */}

                <button
                    type="submit"

                    disabled={loading}

                    style={{
                        width: "100%",

                        padding:
                            "16px 20px",

                        background:
                            "#2563eb",

                        color: "white",

                        border: "none",

                        borderRadius:
                            "14px",

                        fontSize: "16px",

                        fontWeight: "700",

                        cursor: "pointer",

                        transition:
                            "all 0.2s ease",

                        boxShadow:
                            "0 8px 24px rgba(37,99,235,0.25)",
                    }}
                >

                    {
                        loading
                            ? "Signing In..."
                            : "Login to FAILSAFE"
                    }

                </button>


                {/* ================================== */}
                {/* FOOTER */}
                {/* ================================== */}

                <p
                    style={{
                        marginTop: "30px",

                        textAlign: "center",

                        color: "#94a3b8",

                        fontSize: "14px",
                    }}
                >
                    Explainable AI for Student
                    Success
                </p>

            </form>

        </div>
    );
}


export default Login;