from fastapi.testclient import TestClient

from app import app

client = TestClient(app)


def test_assistant_reports_unconfigured_state() -> None:
    response = client.get("/assistant/")

    assert response.status_code == 200
    assert response.json()["status"] == "not_configured"


def test_chat_does_not_return_a_simulated_ai_answer() -> None:
    response = client.post("/assistant/chat", json={"prompt": "Olá"})

    assert response.status_code == 503
    assert "provedor de IA" in response.json()["detail"]


def test_chat_rejects_empty_prompt() -> None:
    response = client.post("/assistant/chat", json={"prompt": " "})

    assert response.status_code == 422
