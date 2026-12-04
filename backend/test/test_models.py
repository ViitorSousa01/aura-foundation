import pytest
from pydantic import ValidationError

from models.user import UserCreate, UserInDB, UserPublic


def test_user_creation_requires_a_long_password() -> None:
    with pytest.raises(ValidationError):
        UserCreate(username="vitor", email="vitor@example.com", password="short")


def test_public_user_schema_does_not_expose_password_hash() -> None:
    stored_user = UserInDB(
        username="vitor",
        email="vitor@example.com",
        password_hash="argon2-hash-value",
    )

    public_user = UserPublic.model_validate(stored_user)

    assert public_user.model_dump() == {
        "username": "vitor",
        "email": "vitor@example.com",
    }
    assert "password_hash" not in public_user.model_dump()
