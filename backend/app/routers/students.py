from fastapi import APIRouter
import pandas as pd


# ======================================================
# CREATE ROUTER
# ======================================================

router = APIRouter()


# ======================================================
# PATHS
# ======================================================

STUDENTS_PATH = (
    r"C:\Users\dheer\Desktop\Projects\failsafe"
    r"\backend\data\new_students.csv"
)

PREDICTIONS_PATH = (
    r"C:\Users\dheer\Desktop\Projects\failsafe"
    r"\backend\data\predictions.csv"
)

INTERVENTIONS_PATH = (
    r"C:\Users\dheer\Desktop\Projects\failsafe"
    r"\backend\data\interventions.csv"
)


# ======================================================
# GET ALL STUDENTS
# ======================================================

@router.get("/students")
def get_students():

    try:

        # ==========================================
        # LOAD DATA
        # ==========================================

        students_df = pd.read_csv(
            STUDENTS_PATH
        )

        predictions_df = pd.read_csv(
            PREDICTIONS_PATH
        )

        interventions_df = pd.read_csv(
            INTERVENTIONS_PATH
        )


        # ==========================================
        # RESET INDEXES
        # ==========================================
        # Prevent mismatch after sorting
        # ==========================================

        students_df = students_df.reset_index(
            drop=True
        )

        predictions_df = predictions_df.reset_index(
            drop=True
        )

        interventions_df = interventions_df.reset_index(
            drop=True
        )


        # ==========================================
        # MERGE DATA
        # ==========================================

        combined_df = students_df.copy()


        # ==========================================
        # PREDICTION DATA
        # ==========================================

        combined_df["risk_label"] = (
            predictions_df["risk_label"]
        )

        combined_df["risk_probability"] = (
            predictions_df["risk_probability"]
        )

        combined_df["risk_category"] = (
            predictions_df["risk_category"]
        )


        # ==========================================
        # INTERVENTION DATA
        # ==========================================

        combined_df["severity"] = (
            interventions_df["severity"]
        )

        combined_df[
            "recommended_interventions"
        ] = (
            interventions_df[
                "recommended_interventions"
            ]
        )


        # ==========================================
        # CONVERT TO JSON
        # ==========================================

        students = combined_df.to_dict(
            orient="records"
        )


        # ==========================================
        # RETURN RESPONSE
        # ==========================================

        return {

            "status": "success",

            "total_students": len(students),

            "students": students,
        }

    except Exception as e:

        return {

            "status": "error",

            "message": str(e),
        }


# ======================================================
# GET SINGLE STUDENT
# ======================================================

@router.get("/students/{student_id}")
def get_student(student_id: int):

    try:

        # ==========================================
        # LOAD DATA
        # ==========================================

        students_df = pd.read_csv(
            STUDENTS_PATH
        )

        predictions_df = pd.read_csv(
            PREDICTIONS_PATH
        )

        interventions_df = pd.read_csv(
            INTERVENTIONS_PATH
        )


        # ==========================================
        # RESET INDEXES
        # ==========================================

        students_df = students_df.reset_index(
            drop=True
        )

        predictions_df = predictions_df.reset_index(
            drop=True
        )

        interventions_df = interventions_df.reset_index(
            drop=True
        )


        # ==========================================
        # VALIDATE STUDENT ID
        # ==========================================

        if (
            student_id < 0
            or student_id >= len(students_df)
        ):

            return {

                "status": "error",

                "message": "Student not found",
            }


        # ==========================================
        # BUILD STUDENT OBJECT
        # ==========================================

        student = (
            students_df.iloc[student_id]
            .to_dict()
        )


        # ==========================================
        # PREDICTION DATA
        # ==========================================

        student["risk_label"] = (
            predictions_df.iloc[student_id][
                "risk_label"
            ]
        )

        student["risk_probability"] = float(
            predictions_df.iloc[student_id][
                "risk_probability"
            ]
        )

        student["risk_category"] = (
            predictions_df.iloc[student_id][
                "risk_category"
            ]
        )


        # ==========================================
        # INTERVENTION DATA
        # ==========================================

        student["severity"] = (
            interventions_df.iloc[student_id][
                "severity"
            ]
        )

        student[
            "recommended_interventions"
        ] = (
            interventions_df.iloc[student_id][
                "recommended_interventions"
            ]
        )


        # ==========================================
        # RETURN RESPONSE
        # ==========================================

        return {

            "status": "success",

            "student": student,
        }

    except Exception as e:

        return {

            "status": "error",

            "message": str(e),
        }