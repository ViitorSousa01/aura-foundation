from fastapi import APIRouter, HTTPException, status
from pydantic import BaseModel, Field, field_validator

router = APIRouter()


class ChatRequest(BaseModel):
    prompt: str = Field(min_length=1, max_length=4000)

    @field_validator("prompt")
    @classmethod
    def prompt_must_contain_text(cls, value: str) -> str:
        normalized = value.strip()
        if not normalized:
            raise ValueError("O prompt não pode conter apenas espaços.")
        return normalized


@router.get("/")
async def assistant_info() -> dict[str, str]:
    return {
        "status": "not_configured",
        "message": "O provedor de IA ainda não foi conectado.",
    }


@router.post("/chat")
async def chat_with_assistant(_: ChatRequest) -> None:
    raise HTTPException(
        status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
        detail=(
            "Assistente indisponível: nenhum provedor de IA foi configurado. "
            "Nenhuma resposta simulada será apresentada como se fosse gerada por IA."
        ),
    )
