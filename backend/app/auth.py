from datetime import datetime
from datetime import timedelta

from fastapi import APIRouter
from fastapi import HTTPException

from jose import jwt

from app.schemas import UserCreate
from app.schemas import UserLogin


# ======================================================
# CREATE ROUTER
# ======================================================

router = APIRouter()


# ======================================================
# JWT CONFIG
# ======================================================

SECRET_KEY = "failsafe_secret_key"

ALGORITHM = "HS256"

ACCESS_TOKEN_EXPIRE_MINUTES = 60


# ======================================================
# MOCK USER DATABASE
# ======================================================

fake_users_db = {

    "admin": {

        "username": "admin",

        "password": "admin123",
    }
}


# ======================================================
# CREATE JWT TOKEN
# ======================================================

def create_access_token(data: dict):

    to_encode = data.copy()

    expire = (
        datetime.utcnow()
        + timedelta(
            minutes=ACCESS_TOKEN_EXPIRE_MINUTES
        )
    )

    to_encode.update({"exp": expire})

    encoded_jwt = jwt.encode(
        to_encode,
        SECRET_KEY,
        algorithm=ALGORITHM,
    )

    return encoded_jwt


# ======================================================
# REGISTER ROUTE
# ======================================================

@router.post("/register")
def register(user: UserCreate):

    if user.username in fake_users_db:

        raise HTTPException(
            status_code=400,
            detail="Username already exists",
        )

    fake_users_db[user.username] = {
        "username": user.username,
        "password": user.password,
    }

    return {
        "status": "success",
        "message": "User registered successfully",
    }


# ======================================================
# LOGIN ROUTE
# ======================================================

@router.post("/login")
def login(user: UserLogin):

    db_user = fake_users_db.get(
        user.username
    )

    if not db_user:

        raise HTTPException(
            status_code=401,
            detail="Invalid username or password",
        )

    if user.password != db_user["password"]:

        raise HTTPException(
            status_code=401,
            detail="Invalid username or password",
        )

    access_token = create_access_token(
        data={"sub": user.username}
    )

    return {
        "access_token": access_token,
        "token_type": "bearer",
    }