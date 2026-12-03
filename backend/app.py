from fastapi import FastAPI
from routes import assistant, auth

app = FastAPI(
    title="Aura Soluções API",
    description="API da plataforma Aura Soluções.",
    version="0.2.0",
)

app.include_router(auth.router, prefix="/auth", tags=["Autenticação"])
app.include_router(assistant.router, prefix="/assistant", tags=["Assistente"])


@app.get("/", tags=["Sistema"])
async def root() -> dict[str, str]:
    return {"name": "Aura Soluções API", "status": "online"}


@app.get("/health", tags=["Sistema"])
async def health() -> dict[str, str]:
    return {"status": "healthy"}
