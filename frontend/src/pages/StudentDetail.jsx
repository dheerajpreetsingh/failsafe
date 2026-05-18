import { useEffect, useState } from "react";

import { useParams } from "react-router-dom";

import api from "../api/axios";


function StudentDetail() {

    const { id } = useParams();

    const [student, setStudent] = useState(null);


    // ==================================================
    // FETCH STUDENT
    // ==================================================

    useEffect(() => {

        const fetchStudent = async () => {

            try {

                const response = await api.get(
                    `/students/${id}`
                );

                setStudent(
                    response.data.student
                );

            } catch (error) {

                console.error(error);
            }
        };

        fetchStudent();

    }, [id]);


    // ==================================================
    // LOADING
    // ==================================================

    if (!student) {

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
                    Loading Student...
                </h1>

            </div>
        );
    }


    // ==================================================
    // RISK COLOR
    // ==================================================

    const getRiskColor = () => {

        if (
            student.risk_category ===
            "SEVERE RISK"
        ) {

            return "#991b1b";
        }

        if (
            student.risk_category ===
            "HIGH RISK"
        ) {

            return "#ef4444";
        }

        if (
            student.risk_category ===
            "MODERATE RISK"
        ) {

            return "#f59e0b";
        }

        return "#10b981";
    };


    // ==================================================
    // HEALTH SCORE
    // ==================================================

    const healthScore = Math.round(
        (
            1 -
            Number(student.risk_probability)
        ) * 100
    );


    // ==================================================
    // CARD STYLE
    // ==================================================

    const cardStyle = {

        background: "white",

        borderRadius: "28px",

        padding: "32px",

        border: "1px solid #e5e7eb",

        boxShadow:
            "0 10px 30px rgba(0,0,0,0.05)",
    };


    return (

        <div
            style={{
                padding: "40px",

                minHeight: "100vh",
            }}
        >

            {/* ====================================== */}
            {/* HERO SECTION */}
            {/* ====================================== */}

            <div
                style={{
                    background:
                        "linear-gradient(135deg, #0f172a 0%, #1e293b 100%)",

                    borderRadius: "36px",

                    padding: "50px",

                    marginBottom: "40px",

                    color: "white",

                    position: "relative",

                    overflow: "hidden",
                }}
            >

                <div
                    style={{
                        position: "absolute",

                        top: "-80px",

                        right: "-80px",

                        width: "260px",

                        height: "260px",

                        borderRadius: "999px",

                        background:
                            "rgba(255,255,255,0.05)",
                    }}
                />


                <div
                    style={{
                        display: "flex",

                        justifyContent:
                            "space-between",

                        alignItems:
                            "center",

                        flexWrap: "wrap",

                        gap: "20px",
                    }}
                >

                    <div>

                        <p
                            style={{
                                color:
                                    "#94a3b8",

                                marginBottom:
                                    "14px",

                                letterSpacing:
                                    "2px",

                                fontSize:
                                    "14px",
                            }}
                        >
                            AI STUDENT PROFILE
                        </p>


                        <h1
                            style={{
                                fontSize: "64px",

                                fontWeight:
                                    "900",

                                marginBottom:
                                    "12px",
                            }}
                        >
                            Student #
                            {Number(id) + 1}
                        </h1>


                        <p
                            style={{
                                color:
                                    "#cbd5e1",

                                fontSize:
                                    "18px",

                                maxWidth:
                                    "700px",

                                lineHeight:
                                    "1.8",
                            }}
                        >
                            AI-generated academic
                            risk assessment,
                            intervention planning,
                            and explainability
                            intelligence for
                            proactive student
                            support.
                        </p>

                    </div>


                    <div
                        style={{
                            background:
                                getRiskColor(),

                            padding:
                                "18px 26px",

                            borderRadius:
                                "999px",

                            fontWeight:
                                "800",

                            fontSize:
                                "18px",

                            boxShadow:
                                "0 10px 24px rgba(0,0,0,0.25)",
                        }}
                    >
                        {
                            student.risk_category
                        }
                    </div>

                </div>

            </div>


            {/* ====================================== */}
            {/* METRICS */}
            {/* ====================================== */}

            <div
                style={{
                    display: "grid",

                    gridTemplateColumns:
                        "repeat(auto-fit, minmax(260px, 1fr))",

                    gap: "24px",

                    marginBottom: "40px",
                }}
            >

                {/* ============================== */}
                {/* PROBABILITY */}
                {/* ============================== */}

                <div style={cardStyle}>

                    <p
                        style={{
                            color: "#94a3b8",

                            marginBottom: "14px",

                            fontWeight: "600",
                        }}
                    >
                        Risk Probability
                    </p>

                    <h1
                        style={{
                            fontSize: "54px",

                            color: "#2563eb",

                            fontWeight: "900",
                        }}
                    >
                        {
                            Number(
                                student.risk_probability
                            ).toFixed(2)
                        }
                    </h1>

                </div>


                {/* ============================== */}
                {/* HEALTH SCORE */}
                {/* ============================== */}

                <div style={cardStyle}>

                    <p
                        style={{
                            color: "#94a3b8",

                            marginBottom: "14px",

                            fontWeight: "600",
                        }}
                    >
                        Academic Health Score
                    </p>

                    <h1
                        style={{
                            fontSize: "54px",

                            color: "#10b981",

                            fontWeight: "900",
                        }}
                    >
                        {healthScore}%
                    </h1>

                </div>


                {/* ============================== */}
                {/* STATUS */}
                {/* ============================== */}

                <div style={cardStyle}>

                    <p
                        style={{
                            color: "#94a3b8",

                            marginBottom: "14px",

                            fontWeight: "600",
                        }}
                    >
                        Intervention Status
                    </p>

                    <div
                        style={{
                            display: "inline-block",

                            background:
                                getRiskColor(),

                            color: "white",

                            padding:
                                "12px 20px",

                            borderRadius:
                                "999px",

                            fontWeight:
                                "800",

                            fontSize:
                                "18px",
                        }}
                    >
                        ACTIVE
                    </div>

                </div>

            </div>


            {/* ====================================== */}
            {/* AI INSIGHTS */}
            {/* ====================================== */}

            <div
                style={{
                    ...cardStyle,

                    marginBottom: "40px",
                }}
            >

                <h2
                    style={{
                        fontSize: "34px",

                        marginBottom: "28px",

                        color: "#111827",
                    }}
                >
                    AI Risk Insights
                </h2>


                <div
                    style={{
                        display: "grid",

                        gridTemplateColumns:
                            "repeat(auto-fit, minmax(300px, 1fr))",

                        gap: "20px",
                    }}
                >

                    <div
                        style={{
                            background:
                                "#eff6ff",

                            border:
                                "1px solid #bfdbfe",

                            padding: "24px",

                            borderRadius:
                                "22px",
                        }}
                    >

                        <h3
                            style={{
                                color:
                                    "#1e40af",

                                marginBottom:
                                    "12px",

                                fontSize:
                                    "22px",
                            }}
                        >
                            Prediction Confidence
                        </h3>

                        <p
                            style={{
                                color:
                                    "#1e3a8a",

                                lineHeight:
                                    "1.8",
                            }}
                        >
                            The AI model shows a
                            prediction confidence
                            score of
                            {" "}
                            {
                                Number(
                                    student.risk_probability
                                ).toFixed(2)
                            }
                            ,
                            indicating measurable
                            academic performance
                            concerns.
                        </p>

                    </div>


                    <div
                        style={{
                            background:
                                "#fef2f2",

                            border:
                                "1px solid #fecaca",

                            padding: "24px",

                            borderRadius:
                                "22px",
                        }}
                    >

                        <h3
                            style={{
                                color:
                                    "#b91c1c",

                                marginBottom:
                                    "12px",

                                fontSize:
                                    "22px",
                            }}
                        >
                            Intervention Priority
                        </h3>

                        <p
                            style={{
                                color:
                                    "#7f1d1d",

                                lineHeight:
                                    "1.8",
                            }}
                        >
                            Early intervention is
                            recommended to improve
                            student outcomes and
                            reduce long-term
                            academic risk.
                        </p>

                    </div>


                    <div
                        style={{
                            background:
                                "#f0fdf4",

                            border:
                                "1px solid #bbf7d0",

                            padding: "24px",

                            borderRadius:
                                "22px",
                        }}
                    >

                        <h3
                            style={{
                                color:
                                    "#15803d",

                                marginBottom:
                                    "12px",

                                fontSize:
                                    "22px",
                            }}
                        >
                            Explainable AI
                        </h3>

                        <p
                            style={{
                                color:
                                    "#166534",

                                lineHeight:
                                    "1.8",
                            }}
                        >
                            SHAP explainability
                            visualizations reveal
                            the strongest factors
                            influencing this
                            student's prediction.
                        </p>

                    </div>

                </div>

            </div>


            {/* ====================================== */}
            {/* INTERVENTIONS */}
            {/* ====================================== */}

            <div
                style={{
                    ...cardStyle,

                    marginBottom: "40px",
                }}
            >

                <h2
                    style={{
                        color: "#111827",

                        fontSize: "34px",

                        marginBottom: "28px",
                    }}
                >
                    Recommended Interventions
                </h2>


                {
                    student.recommended_interventions ? (

                        <div
                            style={{
                                display: "flex",

                                flexDirection:
                                    "column",

                                gap: "18px",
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

                                                    borderRadius:
                                                        "22px",

                                                    padding:
                                                        "22px",

                                                    display:
                                                        "flex",

                                                    alignItems:
                                                        "flex-start",

                                                    gap: "16px",

                                                    boxShadow:
                                                        "0 4px 12px rgba(37,99,235,0.08)",
                                                }}
                                            >

                                                <div
                                                    style={{
                                                        minWidth:
                                                            "42px",

                                                        height:
                                                            "42px",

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
                                                            "800",
                                                    }}
                                                >
                                                    AI
                                                </div>


                                                <div
                                                    style={{
                                                        color:
                                                            "#1e3a8a",

                                                        lineHeight:
                                                            "1.8",

                                                        fontWeight:
                                                            "500",

                                                        fontSize:
                                                            "17px",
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
                                color: "#64748b",
                            }}
                        >
                            No interventions
                            available.
                        </p>
                    )
                }

            </div>


            {/* ====================================== */}
            {/* STUDENT SHAP */}
            {/* ====================================== */}

            <div
                style={{
                    ...cardStyle,

                    marginBottom: "40px",
                }}
            >

                <h2
                    style={{
                        color: "#111827",

                        fontSize: "34px",

                        marginBottom: "20px",
                    }}
                >
                    Student Explainability
                </h2>


                <p
                    style={{
                        color: "#64748b",

                        marginBottom: "30px",

                        lineHeight: "1.8",

                        maxWidth: "900px",
                    }}
                >
                    SHAP force plots explain how
                    individual features positively
                    or negatively contributed to
                    this student’s predicted
                    academic risk level.
                </p>


                <div
                    style={{
                        background: "#f8fafc",

                        border:
                            "1px solid #e2e8f0",

                        borderRadius:
                            "28px",

                        padding: "30px",
                    }}
                >

                    <img
                        src={
                            `http://127.0.0.1:8000/output/student_${id}_force.png`
                        }

                        alt="SHAP Force Plot"

                        style={{
                            width: "100%",

                            maxWidth: "1100px",

                            margin: "0 auto",

                            display: "block",

                            borderRadius:
                                "20px",
                        }}
                    />

                </div>

            </div>


            {/* ====================================== */}
            {/* GLOBAL SHAP */}
            {/* ====================================== */}

            <div style={cardStyle}>

                <h2
                    style={{
                        color: "#111827",

                        fontSize: "34px",

                        marginBottom: "20px",
                    }}
                >
                    Global Feature Importance
                </h2>


                <p
                    style={{
                        color: "#64748b",

                        marginBottom: "30px",

                        lineHeight: "1.8",

                        maxWidth: "900px",
                    }}
                >
                    This SHAP summary plot
                    highlights the most influential
                    features driving predictions
                    across the entire uploaded
                    student dataset.
                </p>


                <div
                    style={{
                        background: "#f8fafc",

                        border:
                            "1px solid #e2e8f0",

                        borderRadius:
                            "28px",

                        padding: "30px",
                    }}
                >

                    <img
                        src={
                            "http://127.0.0.1:8000/output/shap_summary.png"
                        }

                        alt="SHAP Summary"

                        style={{
                            width: "100%",

                            maxWidth: "1200px",

                            margin: "0 auto",

                            display: "block",

                            borderRadius:
                                "20px",
                        }}
                    />

                </div>

            </div>

        </div>
    );
}

export default StudentDetail;