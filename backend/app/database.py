from sqlalchemy import create_engine
from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy.orm import sessionmaker


# ======================================================
# DATABASE URL
# ======================================================

DATABASE_URL = (
    "postgresql://postgres:password@localhost/failsafe_db"
)


# ======================================================
# CREATE ENGINE
# ======================================================

engine = create_engine(DATABASE_URL)


# ======================================================
# CREATE SESSION
# ======================================================

SessionLocal = sessionmaker(
    autocommit=False,
    autoflush=False,
    bind=engine,
)


# ======================================================
# BASE CLASS
# ======================================================

Base = declarative_base()


# ======================================================
# DATABASE DEPENDENCY
# ======================================================

def get_db():

    db = SessionLocal()

    try:
        yield db

    finally:
        db.close()