from pydantic import BaseModel
from typing import Optional


# ======================================================
# STUDENT SCHEMAS
# ======================================================

class StudentBase(BaseModel):

    school: Optional[str] = None

    sex: Optional[str] = None

    age: Optional[int] = None

    address: Optional[str] = None

    failures_x: Optional[int] = None

    absences_x: Optional[int] = None

    studytime_x: Optional[int] = None

    health_x: Optional[int] = None


# ======================================================
# STUDENT RESPONSE SCHEMA
# ======================================================

class StudentResponse(StudentBase):

    id: int

    risk_label: Optional[str] = None

    risk_probability: Optional[float] = None

    severity: Optional[str] = None

    recommended_interventions: Optional[str] = None


    class Config:

        from_attributes = True


# ======================================================
# PREDICTION RESPONSE SCHEMA
# ======================================================

class PredictionResponse(BaseModel):

    student_index: int

    risk_prediction: int

    risk_label: str

    risk_probability: float


# ======================================================
# INTERVENTION RESPONSE SCHEMA
# ======================================================

class InterventionResponse(BaseModel):

    student_index: int

    risk_label: str

    risk_probability: float

    severity: str

    recommended_interventions: str


# ======================================================
# AUTH SCHEMAS
# ======================================================

class UserCreate(BaseModel):

    username: str

    password: str


class UserLogin(BaseModel):

    username: str

    password: str


class TokenResponse(BaseModel):

    access_token: str

    token_type: str