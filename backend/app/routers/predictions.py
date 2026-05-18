from fastapi import APIRouter
from fastapi import UploadFile
from fastapi import File

import shutil
import subprocess
import sys

import os


# ======================================================
# CREATE ROUTER
# ======================================================

router = APIRouter()


# ======================================================
# PATHS
# ======================================================

BASE_DIR = (
    r"C:\Users\dheer\Desktop\Projects\failsafe\backend"
)

DATA_PATH = os.path.join(
    BASE_DIR,
    "data",
    "new_students.csv",
)

PREDICT_SCRIPT = os.path.join(
    BASE_DIR,
    "ml",
    "predict.py",
)

SHAP_SCRIPT = os.path.join(
    BASE_DIR,
    "ml",
    "shap_explain.py",
)

INTERVENTION_SCRIPT = os.path.join(
    BASE_DIR,
    "ml",
    "interventions.py",
)


# ======================================================
# PREDICT ROUTE
# ======================================================

@router.post("/predict")
async def predict_students(

    file: UploadFile = File(...)
):

    try:

        # ==========================================
        # SAVE UPLOADED FILE
        # ==========================================

        with open(DATA_PATH, "wb") as buffer:

            shutil.copyfileobj(
                file.file,
                buffer,
            )


        # ==========================================
        # RUN PREDICTION PIPELINE
        # ==========================================

        predict_process = subprocess.run(
            [sys.executable, PREDICT_SCRIPT],
            capture_output=True,
            text=True,
        )

        print("\n========== PREDICT ==========")

        print(predict_process.stdout)

        print(predict_process.stderr)



        shap_process = subprocess.run(
            [sys.executable, SHAP_SCRIPT],
            capture_output=True,
            text=True,
        )

        print("\n========== SHAP ==========")

        print(shap_process.stdout)

        print(shap_process.stderr)



        intervention_process = subprocess.run(
            [sys.executable, INTERVENTION_SCRIPT],
            capture_output=True,
            text=True,
        )

        print("\n========== INTERVENTIONS ==========")

        print(intervention_process.stdout)

        print(intervention_process.stderr)


        # ==========================================
        # SUCCESS RESPONSE
        # ==========================================

        return {

            "status": "success",

            "message":
                "Prediction pipeline completed successfully",
        }

    except Exception as e:

        return {

            "status": "error",

            "message": str(e),
        }