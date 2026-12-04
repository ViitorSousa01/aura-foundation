"""Password hashing helpers.

These helpers use Argon2 through pwdlib. They are not wired to a login endpoint
until the project has persistent user storage and a properly managed secret.
"""
from pwdlib import PasswordHash

_password_hash = PasswordHash.recommended()


def hash_password(password: str) -> str:
    if not password:
        raise ValueError("A senha não pode ser vazia.")
    return _password_hash.hash(password)


def verify_password(password: str, hashed: str) -> bool:
    if not password or not hashed:
        return False
    try:
        return _password_hash.verify(password, hashed)
    except (ValueError, TypeError):
        return False
