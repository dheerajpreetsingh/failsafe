import pandas as pd


# ======================================================
# PATHS
# ======================================================

PREDICTIONS_PATH = r"C:\Users\dheer\Desktop\Projects\failsafe\backend\data\predictions.csv"

SHAP_RESULTS_PATH = r"C:\Users\dheer\Desktop\Projects\failsafe\backend\data\shap_results.csv"

OUTPUT_PATH = r"C:\Users\dheer\Desktop\Projects\failsafe\backend\data\interventions.csv"


# ======================================================
# LOAD DATA
# ======================================================

print("Loading prediction results...")

predictions_df = pd.read_csv(PREDICTIONS_PATH)

print("Loading SHAP results...")

shap_df = pd.read_csv(SHAP_RESULTS_PATH)

print("Files loaded successfully")


# ======================================================
# INTERVENTION RULE MAP
# ======================================================

INTERVENTION_MAP = {

    "num__absences_x":
        "Attendance monitoring and parent meeting",

    "num__failures_x":
        "Academic tutoring and remediation support",

    "num__studytime_x":
        "Structured study planning and mentoring",

    "num__goout_x":
        "Behavioral counseling and time management support",

    "num__Dalc_x":
        "Substance awareness counseling",

    "num__Walc_x":
        "Weekend behavior and wellness monitoring",

    "num__health_x":
        "Health and wellness support",

    "num__famrel_x":
        "Family counseling and relationship support",

    "num__freetime_x":
        "Extracurricular engagement recommendation",

    "num__traveltime_x":
        "Transportation and commute support",
}


# ======================================================
# RISK SEVERITY FUNCTION
# ======================================================

def risk_severity(probability):

    if probability >= 0.80:
        return "CRITICAL"

    elif probability >= 0.60:
        return "HIGH"

    elif probability >= 0.40:
        return "MODERATE"

    else:
        return "LOW"


# ======================================================
# GENERATE INTERVENTIONS
# ======================================================

results = []

student_indices = shap_df["student_index"].unique()

print("\nGenerating interventions...")

for student_id in student_indices:

    student_shap = shap_df[
        shap_df["student_index"] == student_id
    ]

    prediction_row = predictions_df.iloc[student_id]

    risk_probability = prediction_row["risk_probability"]

    risk_label = prediction_row["risk_label"]

    severity = risk_severity(risk_probability)

    interventions = []

    top_features = student_shap["feature"].tolist()

    for feature in top_features:

        if feature in INTERVENTION_MAP:

            interventions.append(
                INTERVENTION_MAP[feature]
            )

    # Remove duplicates
    interventions = list(set(interventions))

    # Default fallback
    if len(interventions) == 0:

        interventions.append(
            "General academic monitoring and mentoring"
        )

    intervention_text = " | ".join(interventions)

    results.append(
        {
            "student_index": student_id,
            "risk_label": risk_label,
            "risk_probability": risk_probability,
            "severity": severity,
            "recommended_interventions": intervention_text,
        }
    )

    print(f"\n========== STUDENT {student_id} ==========")

    print(f"Risk Label : {risk_label}")

    print(f"Severity   : {severity}")

    print(
        f"Interventions:\n{intervention_text}"
    )


# ======================================================
# SAVE RESULTS
# ======================================================

results_df = pd.DataFrame(results)

results_df = results_df.sort_values(
    by="risk_probability",
    ascending=False,
)

results_df.to_csv(OUTPUT_PATH, index=False)

print(f"\nInterventions saved successfully:\n{OUTPUT_PATH}")