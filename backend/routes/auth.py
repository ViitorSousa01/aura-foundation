from fastapi import APIRouter, HTTPException, status
from pydantic import BaseModel, Field

router = APIRouter()


class LoginRequest(BaseModel):
    username: str = Field(min_length=3, max_length=80)
    password: str = Field(min_length=8, max_length=256)


@router.post("/login")
async def login(_: LoginRequest) -> None:
    raise HTTPException(
        status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
        detail=(
            "Autenticação ainda não está configurada. "
            "O serviço será habilitado após a implementação de armazenamento "
            "persistente de usuários e gerenciamento seguro de sessões."
        ),
    )
