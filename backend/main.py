import os
from dotenv import load_dotenv
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

load_dotenv()

from database import engine
import models
from routers import feedback

models.Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="Feedback Management System API",
    description="Centralized system for managing participant feedback",
    version="1.0.0",
)

cors_origins = os.getenv(
    "CORS_ORIGINS",
    "http://localhost:5173,http://localhost:3000,http://localhost:4173",
).split(",")

app.add_middleware(
    CORSMiddleware,
    allow_origins=cors_origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(feedback.router)


@app.get("/")
def root():
    return {
        "message": "Feedback Management System API",
        "version": "1.0.0",
        "docs": "/docs",
    }
