import pandas as pd
import joblib


# ======================================================
# PATHS
# ======================================================

MODEL_PATH = r"C:\Users\dheer\Desktop\Projects\failsafe\backend\ml\model.pkl"

INPUT_DATA_PATH = r"C:\Users\dheer\Desktop\Projects\failsafe\backend\data\new_students.csv"

OUTPUT_PATH = r"C:\Users\dheer\Desktop\Projects\failsafe\backend\data\predictions.csv"


# ======================================================
# LOAD TRAINED MODEL PIPELINE
# ======================================================

print("Loading trained model...")

pipeline = joblib.load(MODEL_PATH)

print("Model loaded successfully")


# ======================================================
# LOAD NEW STUDENT DATA
# ======================================================
# Simulates teacher-uploaded CSV data
# ======================================================

print("\nLoading uploaded student dataset...")

students_df = pd.read_csv(INPUT_DATA_PATH)

print(f"Dataset Shape: {students_df.shape}")


# ======================================================
# PREPARE INPUT FEATURES
# ======================================================
# Uploaded data should already:
# - NOT contain G1/G2/G3
# - NOT contain target variable
# ======================================================

X_inference = students_df.copy()


# ======================================================
# GENERATE PREDICTIONS
# ======================================================

print("\nGenerating risk predictions...")

predictions = pipeline.predict(X_inference)

probabilities = pipeline.predict_proba(X_inference)[:, 1]


# ======================================================
# CREATE RESULTS DATAFRAME
# ======================================================

results = students_df.copy()

results["risk_prediction"] = predictions

results["risk_probability"] = probabilities


# ======================================================
# CONVERT LABELS TO READABLE TEXT
# ======================================================

results["risk_label"] = results["risk_prediction"].map(
    {
        0: "LOW RISK",
        1: "HIGH RISK",
    }
)


# ======================================================
# OPTIONAL RISK CATEGORIES
# ======================================================

def risk_category(prob):
    if prob >= 0.80:
        return "SEVERE RISK"
    elif prob >= 0.60:
        return "HIGH RISK"
    elif prob >= 0.40:
        return "MODERATE RISK"
    else:
        return "LOW RISK"


results["risk_category"] = results["risk_probability"].apply(risk_category)


# ======================================================
# DISPLAY RESULTS
# ======================================================

print("\n========== STUDENT RISK PREDICTIONS ==========")

for index, row in results.iterrows():

    print("\n----------------------------------------")

    print(f"Student Index : {index}")

    print(f"Risk Label    : {row['risk_label']}")

    print(f"Risk Category : {row['risk_category']}")

    print(f"Risk Score    : {row['risk_probability']:.4f}")


# ======================================================
# SAVE PREDICTIONS
# ======================================================

results.to_csv(OUTPUT_PATH, index=False)

print(f"\nPredictions saved successfully:\n{OUTPUT_PATH}")