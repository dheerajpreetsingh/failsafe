from sqlalchemy import Column
from sqlalchemy import Integer
from sqlalchemy import Float
from sqlalchemy import String

from app.database import Base


# ======================================================
# STUDENT TABLE
# ======================================================

class Student(Base):

    __tablename__ = "students"

    id = Column(
        Integer,
        primary_key=True,
        index=True,
    )

    school = Column(String)

    sex = Column(String)

    age = Column(Integer)

    address = Column(String)

    failures_x = Column(Integer)

    absences_x = Column(Integer)

    studytime_x = Column(Integer)

    health_x = Column(Integer)

    risk_label = Column(String)

    risk_probability = Column(Float)

    severity = Column(String)

    recommended_interventions = Column(String)