from fastapi import APIRouter
import pandas as pd


# ======================================================
# CREATE ROUTER
# ======================================================

router = APIRouter()


# ======================================================
# PATHS
# ======================================================

INTERVENTIONS_PATH = (
    r"C:\Users\dheer\Desktop\Projects\failsafe"
    r"\backend\data\interventions.csv"
)


# ======================================================
# INTERVENTIONS ROUTE
# ======================================================

@router.get("/interventions")
def get_interventions():

    try:

        # ==========================================
        # LOAD GENERATED INTERVENTIONS
        # ==========================================

        interventions_df = pd.read_csv(
            INTERVENTIONS_PATH
        )


        # ==========================================
        # CONVERT TO JSON
        # ==========================================

        interventions = interventions_df.to_dict(
            orient="records"
        )


        # ==========================================
        # RETURN RESPONSE
        # ==========================================

        return {
            "status": "success",
            "total_students": len(interventions),
            "interventions": interventions,
        }

    except Exception as e:

        return {
            "status": "error",
            "message": str(e),
        }