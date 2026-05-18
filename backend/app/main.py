from fastapi import FastAPI

from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles

# ======================================================
# IMPORT ROUTERS
# ======================================================

from app.routers import predictions

from app.routers import students

from app.routers import interventions

from app import auth


# ======================================================
# CREATE FASTAPI APP
# ======================================================

app = FastAPI(
    title="Failsafe AI",
    description="AI-Powered Student Risk Detection and Intervention System",
    version="1.0.0",
)

app.mount(
    "/output",
    StaticFiles(
        directory="output"
    ),
    name="output",
)
# ======================================================
# ENABLE CORS
# ======================================================

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# ======================================================
# INCLUDE ROUTERS
# ======================================================

app.include_router(predictions.router)

app.include_router(students.router)

app.include_router(interventions.router)

app.include_router(auth.router)


# ======================================================
# ROOT ROUTE
# ======================================================

@app.get("/")
def root():

    return {
        "message": "Failsafe AI Backend Running Successfully"
    }


# ======================================================
# HEALTH CHECK ROUTE
# ======================================================

@app.get("/health")
def health_check():

    return {
        "status": "healthy"
    }