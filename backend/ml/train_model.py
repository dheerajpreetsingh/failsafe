import pandas as pd
import numpy as np
import joblib


from sklearn.compose import ColumnTransformer
from sklearn.pipeline import Pipeline
from sklearn.preprocessing import OneHotEncoder
from sklearn.metrics import (
    accuracy_score,
    precision_score,
    recall_score,
    f1_score,
    roc_auc_score,
    classification_report,
)

from sklearn.model_selection import (
    train_test_split,
    RandomizedSearchCV,
)

from scipy.stats import randint, uniform

from tqdm import tqdm

from xgboost import XGBClassifier


# ======================================================
# LOAD DATA
# ======================================================

DATA_PATH = r"C:\Users\dheer\Desktop\Projects\failsafe\backend\data\data_v1.csv"
MODEL_PATH = r"C:\Users\dheer\Desktop\Projects\failsafe\backend\ml\model.pkl"


df = pd.read_csv(DATA_PATH)

print("Dataset Loaded Successfully")
print(f"Dataset Shape: {df.shape}")


# ======================================================
# CREATE TARGET VARIABLE
# ======================================================
# Instead of using an arbitrary threshold,
# we create a data-driven risk threshold.
#
# Students below the 25th percentile of final
# Math grades are considered at-risk.
# ======================================================

risk_threshold = df["G3_x"].quantile(0.25)

print(f"Dynamic Risk Threshold (25th percentile): {risk_threshold:.2f}")


df["risk"] = (df["G3_x"] <= risk_threshold).astype(int)

print("Target Variable Created")
print(df["risk"].value_counts())


# ======================================================
# REMOVE DATA LEAKAGE COLUMNS
# ======================================================
# G3 is ALWAYS removed because it is the target.
#
# G1 and G2 are also removed because:
#
# 1. They are extremely correlated with G3
# 2. They make prediction unrealistically easy
# 3. The system should identify risk EARLY
# 4. Real intervention systems work before
#    major exam scores are available
#
# If desired, a second "mid-semester" model
# can later be built using G1/G2.
# ======================================================
# ======================================================
# Remove final grades because they reveal the answer.
#
# Keeping G1/G2 is optional.
# For a stronger early-warning system,
# we remove all direct grade columns.
# ======================================================

leakage_columns = [
    "G1_x",
    "G2_x",
    "G3_x",
    "G1_y",
    "G2_y",
    "G3_y",
]


df = df.drop(columns=leakage_columns)


# ======================================================
# SPLIT FEATURES + TARGET
# ======================================================

X = df.drop(columns=["risk"])
y = df["risk"]


# ======================================================
# IDENTIFY COLUMN TYPES
# ======================================================

categorical_columns = X.select_dtypes(include=["object"]).columns.tolist()
numerical_columns = X.select_dtypes(exclude=["object"]).columns.tolist()

print("\nCategorical Columns:")
print(categorical_columns)

print("\nNumerical Columns:")
print(numerical_columns)


# ======================================================
# PREPROCESSING
# ======================================================
# One-hot encode categorical variables
# Pass numerical columns unchanged
# ======================================================

preprocessor = ColumnTransformer(
    transformers=[
        (
            "cat",
            OneHotEncoder(handle_unknown="ignore"),
            categorical_columns,
        ),
        (
            "num",
            "passthrough",
            numerical_columns,
        ),
    ]
)


# ======================================================
# TRAIN / TEST SPLIT
# ======================================================

X_train, X_test, y_train, y_test = train_test_split(
    X,
    y,
    test_size=0.2,
    stratify=y,
    random_state=42,
)

print("\nTrain/Test Split Completed")
print(f"Training Samples: {X_train.shape[0]}")
print(f"Testing Samples: {X_test.shape[0]}")

X_test.to_csv(r"C:\Users\dheer\Desktop\Projects\failsafe\backend\data\X_test.csv", index=False)
y_test.to_csv(r"C:\Users\dheer\Desktop\Projects\failsafe\backend\data\y_test.csv", index=False)
# ======================================================
# CLASS IMBALANCE HANDLING
# ======================================================

negative_count = (y_train == 0).sum()
positive_count = (y_train == 1).sum()

scale_pos_weight = negative_count / positive_count

print(f"\nscale_pos_weight: {scale_pos_weight:.2f}")


# ======================================================
# BASE MODEL
# ======================================================

base_model = XGBClassifier(
    objective="binary:logistic",
    eval_metric="logloss",
    random_state=42,
)


# ======================================================
# FULL PIPELINE
# ======================================================

pipeline = Pipeline(
    steps=[
        ("preprocessor", preprocessor),
        ("model", base_model),
    ]
)


# ======================================================
# HYPERPARAMETER SEARCH SPACE
# ======================================================

param_distributions = {
    "model__n_estimators": randint(100, 500),
    "model__max_depth": randint(3, 12),
    "model__learning_rate": uniform(0.01, 0.3),
    "model__subsample": uniform(0.6, 0.4),
    "model__colsample_bytree": uniform(0.6, 0.4),
    "model__gamma": uniform(0, 5),
    "model__min_child_weight": randint(1, 10),
    "model__reg_alpha": uniform(0, 5),
    "model__reg_lambda": uniform(0, 5),
    "model__scale_pos_weight": uniform(1, scale_pos_weight + 2),
}


# ======================================================
# RANDOMIZED SEARCH
# ======================================================

random_search = RandomizedSearchCV(
    estimator=pipeline,
    param_distributions=param_distributions,
    n_iter=30,
    scoring="f1",
    cv=5,
    verbose=2,
    random_state=42,
    n_jobs=-1,
)


# ======================================================
# TRAIN MODEL
# ======================================================

print("Starting Hyperparameter Search...")

with tqdm(total=30, desc="Random Search Progress") as pbar:
    random_search.fit(X_train, y_train)
    pbar.update(30)

print("Hyperparameter Search Complete")

print("Best Parameters:")
print(random_search.best_params_)

print(f"Best CV Score: {random_search.best_score_:.4f}")

best_pipeline = random_search.best_estimator_

print("Best Model Selected Successfully")


# ======================================================
# PREDICTIONS
# ======================================================

predictions = best_pipeline.predict(X_test)
probabilities = best_pipeline.predict_proba(X_test)[:, 1]


# ======================================================
# EVALUATION
# ======================================================

accuracy = accuracy_score(y_test, predictions)
precision = precision_score(y_test, predictions)
recall = recall_score(y_test, predictions)
f1 = f1_score(y_test, predictions)
roc_auc = roc_auc_score(y_test, probabilities)


print("\n========== MODEL EVALUATION ==========")
print(f"Accuracy  : {accuracy:.4f}")
print(f"Precision : {precision:.4f}")
print(f"Recall    : {recall:.4f}")
print(f"F1 Score  : {f1:.4f}")
print(f"ROC-AUC   : {roc_auc:.4f}")

print("\nClassification Report:\n")
print(classification_report(y_test, predictions))


# ======================================================
# SAVE MODEL
# ======================================================

joblib.dump(best_pipeline, MODEL_PATH)

print(f"\nModel saved successfully at:\n{MODEL_PATH}")