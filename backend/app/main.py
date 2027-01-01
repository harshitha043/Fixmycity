from app.routers.admin import router as admin_router
from app.routers.complaints import router as complaints_router
from app.routers.profile import router as profile_router
from app.routers.auth import router as auth_router
from fastapi import FastAPI

from app.database import Base, engine
from app import models

# Create database tables
Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="FixMyCity API",
    description="Smart Civic Issue Reporting System",
    version="1.0.0"
)
app.include_router(auth_router)
app.include_router(profile_router)
app.include_router(complaints_router)
app.include_router(admin_router)


@app.get("/")
def home():
    return {
        "message": "Welcome to FixMyCity API!",
        "status": "Backend is running successfully"
    }


@app.get("/health")
def health_check():
    return {
        "status": "healthy",
        "database": "connected"
    }
