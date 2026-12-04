from typing import Literal

from pydantic import BaseModel


class AssistantStatus(BaseModel):
    status: Literal["not_configured"]
    message: str
