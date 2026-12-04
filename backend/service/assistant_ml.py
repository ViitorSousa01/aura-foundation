"""Placeholder for a future AI provider integration.

The project deliberately does not fabricate model responses. Configure a
provider, credentials, timeout policy and data-handling rules before enabling it.
"""


def generate_response(prompt: str) -> dict:
    if not prompt.strip():
        raise ValueError("O prompt não pode ser vazio.")
    raise NotImplementedError(
        "Nenhum provedor de IA está configurado para a Aura Soluções."
    )
