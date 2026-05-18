import { useEffect } from "react";

import { useState } from "react";

import { useNavigate } from "react-router-dom";

import api from "../api/axios";


function StudentList() {

    const navigate = useNavigate();

    const [students, setStudents] = useState([]);

    const [loading, setLoading] = useState(true);

    const [error, setError] = useState("");


    // ==================================================
    // FETCH STUDENTS
    // ==================================================

    useEffect(() => {

        const fetchStudents = async () => {

            try {

                const response = await api.get(
                    "/students"
                );

                if (
                    response.data &&
                    response.data.students
                ) {

                    setStudents(
                        response.data.students
                    );
                }

            } catch (err) {

                console.error(err);

                setError(
                    "Failed to load students"
                );

            } finally {

                setLoading(false);
            }
        };

        fetchStudents();

    }, []);


    // ==================================================
    // LOADING
    // ==================================================

    if (loading) {

        return (

            <div
                style={{
                    padding: "40px",
                }}
            >

                <h1
                    style={{
                        color: "#2563eb",
                    }}
                >
                    Loading Students...
                </h1>

            </div>
        );
    }


    // ==================================================
    // ERROR
    // ==================================================

    if (error) {

        return (

            <div
                style={{
                    padding: "40px",
                }}
            >

                <h1
                    style={{
                        color: "#dc2626",
                    }}
                >
                    {error}
                </h1>

            </div>
        );
    }


    // ==================================================
    // RISK COLOR
    // ==================================================

    const getRiskColor = (riskCategory) => {

        if (
            riskCategory === "SEVERE RISK"
        ) {

            return "#b91c1c";
        }

        if (
            riskCategory === "HIGH RISK"
        ) {

            return "#ef4444";
        }

        if (
            riskCategory === "MODERATE RISK"
        ) {

            return "#f59e0b";
        }

        return "#10b981";
    };


    // ==================================================
    // UI
    // ==================================================

    return (

        <div
            style={{
                padding: "40px",

                minHeight: "100vh",
            }}
        >

            {/* ====================================== */}
            {/* HEADER */}
            {/* ====================================== */}

            <div
                style={{
                    marginBottom: "40px",
                }}
            >

                <h1
                    style={{
                        fontSize: "48px",

                        fontWeight: "800",

                        color: "#111827",

                        marginBottom: "10px",
                    }}
                >
                    Students
                </h1>


                <p
                    style={{
                        color: "#64748b",

                        fontSize: "18px",
                    }}
                >
                    Monitor student risk,
                    interventions, and AI
                    explainability insights.
                </p>

            </div>


            {/* ====================================== */}
            {/* TOTAL */}
            {/* ====================================== */}

            <div
                style={{
                    marginBottom: "35px",

                    background: "white",

                    borderRadius: "20px",

                    padding: "24px",

                    border:
                        "1px solid #e5e7eb",

                    boxShadow:
                        "0 8px 24px rgba(0,0,0,0.04)",
                }}
            >

                <h2
                    style={{
                        color: "#2563eb",

                        fontSize: "32px",
                    }}
                >
                    Total Students:
                    {" "}
                    {students.length}
                </h2>

            </div>


            {/* ====================================== */}
            {/* STUDENT GRID */}
            {/* ====================================== */}

            <div
                style={{
                    display: "grid",

                    gridTemplateColumns:
                        "repeat(auto-fit, minmax(420px, 1fr))",

                    gap: "24px",
                }}
            >

                {
                    students.map((student, index) => (

                        <div
                            key={index}

                            onClick={() =>
                                navigate(
                                    `/students/${index}`
                                )
                            }

                            style={{
                                background: "white",

                                borderRadius: "28px",

                                padding: "30px",

                                border:
                                    "1px solid #e5e7eb",

                                boxShadow:
                                    "0 10px 30px rgba(0,0,0,0.05)",

                                cursor: "pointer",

                                transition:
                                    "all 0.25s ease",

                                position:
                                    "relative",

                                overflow:
                                    "hidden",
                            }}

                            onMouseEnter={(e) => {

                                e.currentTarget.style.transform =
                                    "translateY(-6px)";

                                e.currentTarget.style.boxShadow =
                                    "0 20px 45px rgba(0,0,0,0.08)";
                            }}

                            onMouseLeave={(e) => {

                                e.currentTarget.style.transform =
                                    "translateY(0px)";

                                e.currentTarget.style.boxShadow =
                                    "0 10px 30px rgba(0,0,0,0.05)";
                            }}
                        >

                            {/* ============================== */}
                            {/* TOP SECTION */}
                            {/* ============================== */}

                            <div
                                style={{
                                    display: "flex",

                                    justifyContent:
                                        "space-between",

                                    alignItems:
                                        "center",

                                    marginBottom:
                                        "28px",
                                }}
                            >

                                <h2
                                    style={{
                                        color: "#111827",

                                        fontSize:
                                            "30px",

                                        fontWeight:
                                            "800",
                                    }}
                                >
                                    Student
                                    {" "}
                                    #{index + 1}
                                </h2>


                                <div
                                    style={{
                                        background:
                                            getRiskColor(
                                                student.risk_category
                                            ),

                                        color: "white",

                                        padding:
                                            "10px 18px",

                                        borderRadius:
                                            "999px",

                                        fontWeight:
                                            "800",

                                        fontSize:
                                            "13px",

                                        letterSpacing:
                                            "0.5px",

                                        boxShadow:
                                            "0 4px 12px rgba(0,0,0,0.12)",
                                    }}
                                >
                                    {
                                        student.risk_category
                                    }
                                </div>

                            </div>


                            {/* ============================== */}
                            {/* METRICS */}
                            {/* ============================== */}

                            <div
                                style={{
                                    display: "grid",

                                    gridTemplateColumns:
                                        "1fr 1fr",

                                    gap: "24px",

                                    marginBottom:
                                        "32px",
                                }}
                            >

                                <div>

                                    <p
                                        style={{
                                            color:
                                                "#94a3b8",

                                            marginBottom:
                                                "8px",

                                            fontSize:
                                                "14px",

                                            fontWeight:
                                                "600",
                                        }}
                                    >
                                        Risk Label
                                    </p>

                                    <h3
                                        style={{
                                            color:
                                                "#111827",

                                            fontSize:
                                                "28px",

                                            fontWeight:
                                                "700",
                                        }}
                                    >
                                        {
                                            student.risk_label
                                        }
                                    </h3>

                                </div>


                                <div>

                                    <p
                                        style={{
                                            color:
                                                "#94a3b8",

                                            marginBottom:
                                                "8px",

                                            fontSize:
                                                "14px",

                                            fontWeight:
                                                "600",
                                        }}
                                    >
                                        Probability
                                    </p>

                                    <h3
                                        style={{
                                            color:
                                                "#2563eb",

                                            fontSize:
                                                "28px",

                                            fontWeight:
                                                "800",
                                        }}
                                    >
                                        {
                                            Number(
                                                student.risk_probability
                                            ).toFixed(2)
                                        }
                                    </h3>

                                </div>

                            </div>


                            {/* ============================== */}
                            {/* INTERVENTIONS */}
                            {/* ============================== */}

                            <div>

                                <h3
                                    style={{
                                        color:
                                            "#111827",

                                        marginBottom:
                                            "20px",

                                        fontSize:
                                            "24px",

                                        fontWeight:
                                            "800",
                                    }}
                                >
                                    AI Suggested
                                    Interventions
                                </h3>


                                {
                                    student.recommended_interventions ? (

                                        <div
                                            style={{
                                                display:
                                                    "flex",

                                                flexDirection:
                                                    "column",

                                                gap: "16px",
                                            }}
                                        >

                                            {
                                                student
                                                    .recommended_interventions
                                                    .split("|")
                                                    .map(
                                                        (
                                                            intervention,
                                                            idx
                                                        ) => (

                                                            <div
                                                                key={idx}

                                                                style={{
                                                                    background:
                                                                        "linear-gradient(135deg, #eff6ff 0%, #dbeafe 100%)",

                                                                    border:
                                                                        "1px solid #bfdbfe",

                                                                    padding:
                                                                        "18px 20px",

                                                                    borderRadius:
                                                                        "18px",

                                                                    color:
                                                                        "#1e3a8a",

                                                                    lineHeight:
                                                                        "1.7",

                                                                    fontWeight:
                                                                        "500",

                                                                    display:
                                                                        "flex",

                                                                    alignItems:
                                                                        "flex-start",

                                                                    gap: "14px",

                                                                    boxShadow:
                                                                        "0 4px 12px rgba(37,99,235,0.08)",
                                                                }}
                                                            >

                                                                {/* ===== AI BADGE ===== */}

                                                                <div
                                                                    style={{
                                                                        minWidth:
                                                                            "34px",

                                                                        height:
                                                                            "34px",

                                                                        borderRadius:
                                                                            "999px",

                                                                        background:
                                                                            "#2563eb",

                                                                        color:
                                                                            "white",

                                                                        display:
                                                                            "flex",

                                                                        alignItems:
                                                                            "center",

                                                                        justifyContent:
                                                                            "center",

                                                                        fontWeight:
                                                                            "700",

                                                                        fontSize:
                                                                            "14px",

                                                                        marginTop:
                                                                            "2px",
                                                                    }}
                                                                >
                                                                    AI
                                                                </div>


                                                                {/* ===== TEXT ===== */}

                                                                <div
                                                                    style={{
                                                                        flex: 1,
                                                                    }}
                                                                >
                                                                    {
                                                                        intervention.trim()
                                                                    }
                                                                </div>

                                                            </div>
                                                        )
                                                    )
                                            }

                                        </div>

                                    ) : (

                                        <p
                                            style={{
                                                color:
                                                    "#94a3b8",
                                            }}
                                        >
                                            No interventions
                                            available
                                        </p>
                                    )
                                }

                            </div>

                        </div>
                    ))
                }

            </div>

        </div>
    );
}

export default StudentList;