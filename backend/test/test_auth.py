import asyncio

import pytest
from fastapi import HTTPException

from routes.auth import LoginRequest, login
from service.auth_service import hash_password, verify_password


def test_password_hash_is_salted_and_verifiable() -> None:
    password = "senha-forte-de-teste"
    first_hash = hash_password(password)
    second_hash = hash_password(password)

    assert first_hash != password
    assert first_hash != second_hash
    assert verify_password(password, first_hash)
    assert not verify_password("senha-incorreta", first_hash)


def test_empty_password_is_rejected() -> None:
    with pytest.raises(ValueError):
        hash_password("")


def test_login_is_disabled_until_real_user_storage_exists() -> None:
    request = LoginRequest(username="admin", password="password123")

    with pytest.raises(HTTPException) as error:
        asyncio.run(login(request))

    assert error.value.status_code == 503
