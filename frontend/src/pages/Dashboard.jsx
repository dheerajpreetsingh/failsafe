import { useEffect, useState } from "react";

import api from "../api/axios";

import {
    PieChart,
    Pie,
    Cell,
    Tooltip,
    Legend,
    ResponsiveContainer,
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
} from "recharts";


function Dashboard() {

    const [students, setStudents] = useState([]);

    const [loading, setLoading] = useState(true);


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

            } catch (error) {

                console.error(error);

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
                    padding: "50px",
                }}
            >

                <h1
                    style={{
                        color: "#2563eb",
                    }}
                >
                    Loading Dashboard...
                </h1>

            </div>
        );
    }


    // ==================================================
    // RISK COUNTS
    // ==================================================

    const highRisk = students.filter(
        (student) =>
            student.risk_category ===
            "HIGH RISK"
    ).length;


    const moderateRisk = students.filter(
        (student) =>
            student.risk_category ===
            "MODERATE RISK"
    ).length;


    const lowRisk = students.filter(
        (student) =>
            student.risk_category ===
            "LOW RISK"
    ).length;


    const severeRisk = students.filter(
        (student) =>
            student.risk_category ===
            "SEVERE RISK"
    ).length;


    // ==================================================
    // HEALTH SCORE
    // ==================================================

    const healthScore = Math.max(
        0,
        Math.round(
            (
                (
                    lowRisk * 1
                    +
                    moderateRisk * 0.6
                    +
                    highRisk * 0.3
                    +
                    severeRisk * 0.1
                )
                /
                students.length
            ) * 100
        )
    );


    // ==================================================
    // CHART DATA
    // ==================================================

    const chartData = [
        {
            name: "Severe",
            value: severeRisk,
        },
        {
            name: "High",
            value: highRisk,
        },
        {
            name: "Moderate",
            value: moderateRisk,
        },
        {
            name: "Low",
            value: lowRisk,
        },
    ];


    const COLORS = [
        "#991b1b",
        "#ef4444",
        "#f59e0b",
        "#10b981",
    ];


    // ==================================================
    // TOP PRIORITY STUDENTS
    // ==================================================

    const priorityStudents = [...students]
        .sort(
            (a, b) =>
                b.risk_probability
                -
                a.risk_probability
        )
        .slice(0, 5);


    // ==================================================
    // INTERVENTION COUNTS
    // ==================================================

    let tutoringCount = 0;
    let attendanceCount = 0;
    let counselingCount = 0;

    students.forEach((student) => {

        const interventions =
            student.recommended_interventions || "";

        if (
            interventions.includes(
                "Academic tutoring"
            )
        ) {
            tutoringCount++;
        }

        if (
            interventions.includes(
                "Attendance monitoring"
            )
        ) {
            attendanceCount++;
        }

        if (
            interventions.includes(
                "Behavioral counseling"
            )
        ) {
            counselingCount++;
        }
    });


    // ==================================================
    // CARD STYLE
    // ==================================================

    const cardStyle = {

        background: "white",

        borderRadius: "28px",

        padding: "30px",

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
            {/* HEADER */}
            {/* ====================================== */}

            <div
                style={{
                    marginBottom: "50px",
                }}
            >

                <h1
                    style={{
                        fontSize: "58px",

                        fontWeight: "900",

                        color: "#111827",

                        marginBottom: "14px",
                    }}
                >
                    FAILSAFE
                </h1>


                <p
                    style={{
                        fontSize: "18px",

                        color: "#64748b",

                        lineHeight: "1.7",

                        maxWidth: "900px",
                    }}
                >
                    AI-Powered Student Risk
                    Intelligence Platform for
                    early intervention,
                    explainable analytics, and
                    academic health monitoring.
                </p>

            </div>


            {/* ====================================== */}
            {/* HERO METRICS */}
            {/* ====================================== */}

            <div
                style={{
                    display: "grid",

                    gridTemplateColumns:
                        "repeat(auto-fit, minmax(240px, 1fr))",

                    gap: "24px",

                    marginBottom: "50px",
                }}
            >

                <div style={cardStyle}>

                    <p
                        style={{
                            color: "#64748b",
                        }}
                    >
                        Total Students
                    </p>

                    <h1
                        style={{
                            fontSize: "54px",

                            color: "#2563eb",
                        }}
                    >
                        {students.length}
                    </h1>

                </div>


                <div style={cardStyle}>

                    <p
                        style={{
                            color: "#64748b",
                        }}
                    >
                        Severe + High Risk
                    </p>

                    <h1
                        style={{
                            fontSize: "54px",

                            color: "#ef4444",
                        }}
                    >
                        {
                            severeRisk +
                            highRisk
                        }
                    </h1>

                </div>


                <div style={cardStyle}>

                    <p
                        style={{
                            color: "#64748b",
                        }}
                    >
                        Academic Health Score
                    </p>

                    <h1
                        style={{
                            fontSize: "54px",

                            color: "#10b981",
                        }}
                    >
                        {healthScore}%
                    </h1>

                </div>


                <div style={cardStyle}>

                    <p
                        style={{
                            color: "#64748b",
                        }}
                    >
                        AI Interventions
                    </p>

                    <h1
                        style={{
                            fontSize: "54px",

                            color: "#7c3aed",
                        }}
                    >
                        {
                            tutoringCount +
                            attendanceCount +
                            counselingCount
                        }
                    </h1>

                </div>

            </div>


            {/* ====================================== */}
            {/* CHARTS */}
            {/* ====================================== */}

            <div
                style={{
                    display: "grid",

                    gridTemplateColumns:
                        "1fr 1fr",

                    gap: "30px",

                    marginBottom: "40px",
                }}
            >

                {/* ============================== */}
                {/* PIE */}
                {/* ============================== */}

                <div style={cardStyle}>

                    <h2
                        style={{
                            marginBottom: "24px",

                            fontSize: "28px",

                            color: "#111827",
                        }}
                    >
                        Risk Distribution
                    </h2>

                    <ResponsiveContainer
                        width="100%"
                        height={400}
                    >

                        <PieChart>

                            <Pie
                                data={chartData}

                                dataKey="value"

                                outerRadius={140}

                                label
                            >

                                {
                                    chartData.map(
                                        (
                                            entry,
                                            index
                                        ) => (

                                            <Cell
                                                key={index}

                                                fill={
                                                    COLORS[index]
                                                }
                                            />
                                        )
                                    )
                                }

                            </Pie>

                            <Tooltip />

                            <Legend />

                        </PieChart>

                    </ResponsiveContainer>

                </div>


                {/* ============================== */}
                {/* BAR */}
                {/* ============================== */}

                <div style={cardStyle}>

                    <h2
                        style={{
                            marginBottom: "24px",

                            fontSize: "28px",

                            color: "#111827",
                        }}
                    >
                        Risk Severity Overview
                    </h2>

                    <ResponsiveContainer
                        width="100%"
                        height={400}
                    >

                        <BarChart
                            data={chartData}
                        >

                            <CartesianGrid
                                strokeDasharray="3 3"
                            />

                            <XAxis
                                dataKey="name"
                            />

                            <YAxis />

                            <Tooltip />

                            <Bar
                                dataKey="value"

                                radius={[
                                    8,
                                    8,
                                    0,
                                    0,
                                ]}
                            >

                                {
                                    chartData.map(
                                        (
                                            entry,
                                            index
                                        ) => (

                                            <Cell
                                                key={index}

                                                fill={
                                                    COLORS[index]
                                                }
                                            />
                                        )
                                    )
                                }

                            </Bar>

                        </BarChart>

                    </ResponsiveContainer>

                </div>

            </div>


            {/* ====================================== */}
            {/* INSIGHTS + INTERVENTIONS */}
            {/* ====================================== */}

            <div
                style={{
                    display: "grid",

                    gridTemplateColumns:
                        "1fr 1fr",

                    gap: "30px",

                    marginBottom: "40px",
                }}
            >

                {/* ============================== */}
                {/* AI INSIGHTS */}
                {/* ============================== */}

                <div style={cardStyle}>

                    <h2
                        style={{
                            fontSize: "28px",

                            marginBottom: "24px",

                            color: "#111827",
                        }}
                    >
                        AI Insights
                    </h2>


                    <div
                        style={{
                            display: "flex",

                            flexDirection:
                                "column",

                            gap: "18px",
                        }}
                    >

                        <div
                            style={{
                                background:
                                    "#eff6ff",

                                padding: "18px",

                                borderRadius:
                                    "16px",

                                color: "#1e3a8a",
                            }}
                        >
                            Attendance and
                            academic engagement
                            remain the strongest
                            predictors of student
                            failure risk.
                        </div>


                        <div
                            style={{
                                background:
                                    "#fef2f2",

                                padding: "18px",

                                borderRadius:
                                    "16px",

                                color: "#991b1b",
                            }}
                        >
                            {
                                severeRisk +
                                highRisk
                            }
                            {" "}
                            students require
                            immediate intervention
                            support.
                        </div>


                        <div
                            style={{
                                background:
                                    "#f0fdf4",

                                padding: "18px",

                                borderRadius:
                                    "16px",

                                color: "#166534",
                            }}
                        >
                            Academic tutoring is
                            the most recommended
                            intervention strategy
                            across the cohort.
                        </div>

                    </div>

                </div>


                {/* ============================== */}
                {/* INTERVENTION ANALYTICS */}
                {/* ============================== */}

                <div style={cardStyle}>

                    <h2
                        style={{
                            fontSize: "28px",

                            marginBottom: "24px",

                            color: "#111827",
                        }}
                    >
                        Intervention Analytics
                    </h2>


                    <div
                        style={{
                            display: "flex",

                            flexDirection:
                                "column",

                            gap: "20px",
                        }}
                    >

                        <div>

                            <p>
                                Academic Tutoring
                            </p>

                            <h1
                                style={{
                                    color:
                                        "#2563eb",
                                }}
                            >
                                {tutoringCount}
                            </h1>

                        </div>


                        <div>

                            <p>
                                Attendance Monitoring
                            </p>

                            <h1
                                style={{
                                    color:
                                        "#f59e0b",
                                }}
                            >
                                {attendanceCount}
                            </h1>

                        </div>


                        <div>

                            <p>
                                Counseling Support
                            </p>

                            <h1
                                style={{
                                    color:
                                        "#7c3aed",
                                }}
                            >
                                {counselingCount}
                            </h1>

                        </div>

                    </div>

                </div>

            </div>


            {/* ====================================== */}
            {/* PRIORITY STUDENTS */}
            {/* ====================================== */}

            <div style={cardStyle}>

                <h2
                    style={{
                        fontSize: "30px",

                        marginBottom: "30px",

                        color: "#111827",
                    }}
                >
                    Priority Students
                </h2>


                <div
                    style={{
                        overflowX: "auto",
                    }}
                >

                    <table
                        style={{
                            width: "100%",

                            borderCollapse:
                                "collapse",
                        }}
                    >

                        <thead>

                            <tr
                                style={{
                                    background:
                                        "#f8fafc",
                                }}
                            >

                                <th
                                    style={{
                                        padding:
                                            "18px",

                                        textAlign:
                                            "left",
                                    }}
                                >
                                    Student
                                </th>

                                <th
                                    style={{
                                        padding:
                                            "18px",

                                        textAlign:
                                            "left",
                                    }}
                                >
                                    Risk
                                </th>

                                <th
                                    style={{
                                        padding:
                                            "18px",

                                        textAlign:
                                            "left",
                                    }}
                                >
                                    Probability
                                </th>

                                <th
                                    style={{
                                        padding:
                                            "18px",

                                        textAlign:
                                            "left",
                                    }}
                                >
                                    Action Required
                                </th>

                            </tr>

                        </thead>


                        <tbody>

                            {
                                priorityStudents.map(
                                    (
                                        student,
                                        index
                                    ) => (

                                        <tr
                                            key={index}

                                            style={{
                                                borderBottom:
                                                    "1px solid #e5e7eb",
                                            }}
                                        >

                                            <td
                                                style={{
                                                    padding:
                                                        "18px",
                                                }}
                                            >
                                                Student #
                                                {index + 1}
                                            </td>

                                            <td
                                                style={{
                                                    padding:
                                                        "18px",

                                                    color:
                                                        "#dc2626",

                                                    fontWeight:
                                                        "700",
                                                }}
                                            >
                                                {
                                                    student.risk_category
                                                }
                                            </td>

                                            <td
                                                style={{
                                                    padding:
                                                        "18px",
                                                }}
                                            >
                                                {
                                                    Number(
                                                        student.risk_probability
                                                    ).toFixed(
                                                        2
                                                    )
                                                }
                                            </td>

                                            <td
                                                style={{
                                                    padding:
                                                        "18px",
                                                }}
                                            >
                                                Immediate faculty
                                                review and AI
                                                intervention
                                            </td>

                                        </tr>
                                    )
                                )
                            }

                        </tbody>

                    </table>

                </div>

            </div>

        </div>
    );
}

export default Dashboard;