import os
from pathlib import Path

from dotenv import load_dotenv
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

backend_dir = Path(__file__).resolve().parent
load_dotenv(backend_dir / ".env")
load_dotenv(backend_dir.parent / ".env")

from routes import assistant, auth

app = FastAPI(
    title="Aura Soluções API",
    description="API da plataforma Aura Soluções.",
    version="0.3.0",
)

allowed_origins = [
    origin.strip()
    for origin in os.getenv("CORS_ORIGINS", "http://localhost:3000").split(",")
    if origin.strip()
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=allowed_origins,
    allow_credentials=False,
    allow_methods=["GET", "POST"],
    allow_headers=["Content-Type", "Authorization"],
)

app.include_router(auth.router, prefix="/auth", tags=["Autenticação"])
app.include_router(assistant.router, prefix="/assistant", tags=["Assistente"])


@app.get("/", tags=["Sistema"])
async def root() -> dict[str, str]:
    return {"name": "Aura Soluções API", "status": "online"}


@app.get("/health", tags=["Sistema"])
async def health() -> dict[str, str]:
    return {"status": "healthy"}
