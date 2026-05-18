import pandas as pd
import joblib
import shap
import matplotlib.pyplot as plt


# ======================================================
# PATHS
# ======================================================

MODEL_PATH = r"C:\Users\dheer\Desktop\Projects\failsafe\backend\ml\model.pkl"

INPUT_DATA_PATH = r"C:\Users\dheer\Desktop\Projects\failsafe\backend\data\new_students.csv"

OUTPUT_DATA_PATH = r"C:\Users\dheer\Desktop\Projects\failsafe\backend\data\shap_results.csv"


# ======================================================
# LOAD TRAINED PIPELINE
# ======================================================

print("Loading trained model pipeline...")

pipeline = joblib.load(MODEL_PATH)

print("Model loaded successfully")


# ======================================================
# LOAD NEW STUDENT DATA
# ======================================================

print("\nLoading uploaded student dataset...")

students_df = pd.read_csv(INPUT_DATA_PATH)

print(f"Dataset Shape: {students_df.shape}")


# ======================================================
# PREPARE INPUT FEATURES
# ======================================================

X_inference = students_df.copy()


# ======================================================
# EXTRACT PREPROCESSOR + MODEL
# ======================================================
# SHAP needs transformed feature values
# ======================================================

preprocessor = pipeline.named_steps["preprocessor"]

model = pipeline.named_steps["model"]


# ======================================================
# TRANSFORM FEATURES
# ======================================================

print("\nTransforming features...")

X_transformed = preprocessor.transform(X_inference)


# ======================================================
# GET FEATURE NAMES
# ======================================================

feature_names = preprocessor.get_feature_names_out()


# ======================================================
# CREATE SHAP EXPLAINER
# ======================================================

print("\nCreating SHAP explainer...")

explainer = shap.TreeExplainer(model)


# ======================================================
# GENERATE SHAP VALUES
# ======================================================

print("\nGenerating SHAP values...")

shap_values = explainer(X_transformed)
print("SHAP generation complete")


# ======================================================
# GLOBAL FEATURE IMPORTANCE
# ======================================================

print("\nGenerating SHAP summary plot...")

shap.summary_plot(
    shap_values.values,
    X_transformed,
    feature_names=feature_names,
    show=False,
)

plt.tight_layout()

plt.savefig(
    r"C:\Users\dheer\Desktop\Projects\failsafe\backend\output\shap_summary.png",
    bbox_inches="tight",
)

plt.close()

print("SHAP summary plot saved successfully")


# ======================================================
# LOCAL EXPLANATIONS FOR EACH STUDENT
# ======================================================

results = []

for i in range(len(students_df)):

    student_shap = shap_values.values[i]

    shap_df = pd.DataFrame(
        {
            "feature": feature_names,
            "shap_value": student_shap,
        }
    )

    shap_df["abs_shap"] = shap_df["shap_value"].abs()

    shap_df = shap_df.sort_values(
        by="abs_shap",
        ascending=False,
    )

    top_features = shap_df.head(5)

    print(f"\n========== STUDENT {i} ==========")

    for _, row in top_features.iterrows():

        print(
            f"{row['feature']} --> {row['shap_value']:.4f}"
        )

    for _, row in top_features.iterrows():

        results.append(
            {
                "student_index": i,
                "feature": row["feature"],
                "shap_value": row["shap_value"],
            }
        )


# ======================================================
# SAVE SHAP RESULTS
# ======================================================

results_df = pd.DataFrame(results)

results_df.to_csv(OUTPUT_DATA_PATH, index=False)

print(f"\nSHAP results saved to:\n{OUTPUT_DATA_PATH}")


# ======================================================
# GENERATE FORCE PLOTS FOR ALL STUDENTS
# ======================================================

print("\nGenerating individual student force plots...")


for i in range(len(students_df)):

    shap.force_plot(
        explainer.expected_value,
        shap_values.values[i],
        feature_names=feature_names,
        matplotlib=True,
        show=False,
    )

    plt.savefig(
        rf"C:\Users\dheer\Desktop\Projects\failsafe\backend\output\student_{i}_force.png",
        bbox_inches="tight",
    )

    plt.close()

    print(f"Saved force plot for student {i}")