import { useState } from "react";

import api from "../api/axios";


function Upload() {

    const [file, setFile] = useState(null);

    const [loading, setLoading] = useState(false);

    const [message, setMessage] = useState("");


    // ==================================================
    // HANDLE FILE CHANGE
    // ==================================================

    const handleFileChange = (event) => {

        setFile(event.target.files[0]);
    };


    // ==================================================
    // HANDLE UPLOAD
    // ==================================================

    const handleUpload = async () => {

        if (!file) {

            setMessage(
                "Please select a CSV file."
            );

            return;
        }

        try {

            setLoading(true);

            setMessage("");

            const formData = new FormData();

            formData.append(
                "file",
                file
            );


            await api.post(
                "/predict",
                formData,
                {
                    headers: {
                        "Content-Type":
                            "multipart/form-data",
                    },
                }
            );

            setMessage(
                "Upload successful. AI prediction pipeline completed successfully."
            );

        } catch (error) {

            console.error(error);

            setMessage(
                "Upload failed. Please try again."
            );

        } finally {

            setLoading(false);
        }
    };


    // ==================================================
    // UI
    // ==================================================

    return (

        <div
            style={{
                minHeight: "100vh",

                padding: "40px",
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
                        fontSize: "52px",

                        fontWeight: "800",

                        color: "#111827",

                        marginBottom: "10px",
                    }}
                >
                    Upload Dataset
                </h1>


                <p
                    style={{
                        color: "#64748b",

                        fontSize: "18px",

                        lineHeight: "1.7",
                    }}
                >
                    Upload a student CSV dataset
                    to generate AI-powered risk
                    predictions, interventions,
                    and SHAP explainability
                    insights.
                </p>

            </div>


            {/* ====================================== */}
            {/* MAIN CARD */}
            {/* ====================================== */}

            <div
                style={{
                    background: "white",

                    borderRadius: "28px",

                    padding: "40px",

                    border:
                        "1px solid #e5e7eb",

                    boxShadow:
                        "0 10px 30px rgba(0,0,0,0.05)",

                    maxWidth: "800px",
                }}
            >

                {/* ================================== */}
                {/* DROP AREA */}
                {/* ================================== */}

                <div
                    style={{
                        border:
                            "2px dashed #cbd5e1",

                        borderRadius: "24px",

                        padding: "50px 30px",

                        textAlign: "center",

                        background:
                            "#f8fafc",

                        marginBottom: "30px",
                    }}
                >

                    <h2
                        style={{
                            color: "#111827",

                            fontSize: "28px",

                            marginBottom: "12px",
                        }}
                    >
                        Upload CSV File
                    </h2>


                    <p
                        style={{
                            color: "#64748b",

                            marginBottom: "30px",

                            lineHeight: "1.7",
                        }}
                    >
                        Select a student dataset
                        CSV file to begin AI
                        analysis and prediction.
                    </p>


                    {/* ========================== */}
                    {/* FILE INPUT */}
                    {/* ========================== */}

                    <input
                        type="file"

                        accept=".csv"

                        onChange={
                            handleFileChange
                        }

                        style={{
                            marginBottom:
                                "20px",

                            fontSize: "16px",
                        }}
                    />


                    {/* ========================== */}
                    {/* FILE NAME */}
                    {/* ========================== */}

                    {
                        file && (

                            <div
                                style={{
                                    marginTop:
                                        "20px",

                                    background:
                                        "white",

                                    border:
                                        "1px solid #e2e8f0",

                                    borderRadius:
                                        "16px",

                                    padding:
                                        "16px",

                                    display:
                                        "inline-block",
                                }}
                            >

                                <p
                                    style={{
                                        color:
                                            "#2563eb",

                                        fontWeight:
                                            "600",
                                    }}
                                >
                                    Selected:
                                    {" "}
                                    {file.name}
                                </p>

                            </div>
                        )
                    }

                </div>


                {/* ================================== */}
                {/* BUTTON */}
                {/* ================================== */}

                <button
                    onClick={handleUpload}

                    disabled={loading}

                    style={{
                        width: "100%",

                        background:
                            "#2563eb",

                        color: "white",

                        padding:
                            "18px 24px",

                        border: "none",

                        borderRadius:
                            "16px",

                        fontSize: "18px",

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
                            ? "Processing Dataset..."
                            : "Run AI Prediction Pipeline"
                    }

                </button>


                {/* ================================== */}
                {/* STATUS MESSAGE */}
                {/* ================================== */}

                {
                    message && (

                        <div
                            style={{
                                marginTop: "24px",

                                padding:
                                    "18px 20px",

                                borderRadius:
                                    "16px",

                                background:
                                    message.includes(
                                        "successful"
                                    )
                                        ? "#dcfce7"
                                        : "#fee2e2",

                                color:
                                    message.includes(
                                        "successful"
                                    )
                                        ? "#166534"
                                        : "#dc2626",

                                lineHeight:
                                    "1.6",

                                fontWeight:
                                    "500",
                            }}
                        >
                            {message}
                        </div>
                    )
                }

            </div>

        </div>
    );
}

export default Upload;