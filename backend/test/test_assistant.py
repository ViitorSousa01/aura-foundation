import asyncio

import pytest
from fastapi import HTTPException
from pydantic import ValidationError

from routes.assistant import ChatRequest, assistant_info, chat_with_assistant


def test_assistant_reports_unconfigured_state() -> None:
    response = asyncio.run(assistant_info())

    assert response["status"] == "not_configured"


def test_chat_does_not_return_a_simulated_ai_answer() -> None:
    request = ChatRequest(prompt="Olá")

    with pytest.raises(HTTPException) as error:
        asyncio.run(chat_with_assistant(request))

    assert error.value.status_code == 503
    assert "provedor de IA" in error.value.detail


def test_chat_rejects_blank_prompt() -> None:
    with pytest.raises(ValidationError):
        ChatRequest(prompt=" ")
