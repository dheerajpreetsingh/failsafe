import { Link, useLocation } from "react-router-dom";


// ======================================================
// NAVBAR COMPONENT
// ======================================================

function Navbar() {

    const location = useLocation();


    // ==================================================
    // ACTIVE LINK STYLE
    // ==================================================

    const isActive = (path) => {

        return location.pathname === path;
    };


    // ==================================================
    // HANDLE LOGOUT
    // ==================================================

    const handleLogout = () => {

        localStorage.removeItem(
            "access_token"
        );

        window.location.href = "/";
    };


    // ==================================================
    // NAV LINK STYLE
    // ==================================================

    const navLinkStyle = (path) => ({

        padding: "10px 18px",

        borderRadius: "12px",

        fontWeight: "600",

        transition: "all 0.2s ease",

        color: isActive(path)
            ? "#2563eb"
            : "#475569",

        backgroundColor: isActive(path)
            ? "#dbeafe"
            : "transparent",
    });


    return (

        <nav
            style={{
                width: "100%",

                background: "rgba(255,255,255,0.85)",

                backdropFilter: "blur(12px)",

                borderBottom:
                    "1px solid #e5e7eb",

                padding:
                    "18px 40px",

                display: "flex",

                alignItems: "center",

                justifyContent:
                    "space-between",

                position: "sticky",

                top: 0,

                zIndex: 1000,
            }}
        >

            {/* ====================================== */}
            {/* LOGO */}
            {/* ====================================== */}

            <div>

                <h1
                    style={{
                        fontSize: "30px",

                        fontWeight: "800",

                        color: "#2563eb",

                        letterSpacing: "1px",
                    }}
                >
                    FAILSAFE
                </h1>

            </div>


            {/* ====================================== */}
            {/* NAV LINKS */}
            {/* ====================================== */}

            <div
                style={{
                    display: "flex",

                    alignItems: "center",

                    gap: "14px",
                }}
            >

                {/* ============================== */}
                {/* DASHBOARD */}
                {/* ============================== */}

                <Link
                    to="/dashboard"

                    style={
                        navLinkStyle(
                            "/dashboard"
                        )
                    }
                >
                    Dashboard
                </Link>


                {/* ============================== */}
                {/* STUDENTS */}
                {/* ============================== */}

                <Link
                    to="/students"

                    style={
                        navLinkStyle(
                            "/students"
                        )
                    }
                >
                    Students
                </Link>


                {/* ============================== */}
                {/* UPLOAD */}
                {/* ============================== */}

                <Link
                    to="/upload"

                    style={
                        navLinkStyle(
                            "/upload"
                        )
                    }
                >
                    Upload
                </Link>


                {/* ============================== */}
                {/* LOGOUT */}
                {/* ============================== */}

                <button
                    onClick={handleLogout}

                    style={{
                        background:
                            "#2563eb",

                        color: "white",

                        border: "none",

                        padding:
                            "12px 22px",

                        borderRadius:
                            "12px",

                        fontWeight: "600",

                        cursor: "pointer",

                        transition:
                            "all 0.2s ease",

                        boxShadow:
                            "0 4px 14px rgba(37,99,235,0.25)",
                    }}
                >
                    Logout
                </button>

            </div>

        </nav>
    );
}


export default Navbar;