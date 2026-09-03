import hmac

from django.conf import settings
from rest_framework.permissions import BasePermission


class HasApiKey(BasePermission):
    """Checagem de chave única no header X-API-Key (app single-user).

    Se API_KEY estiver vazia (dev local), a checagem é desligada.
    """

    message = "Chave de API ausente ou inválida."

    def has_permission(self, request, view) -> bool:
        expected = settings.API_KEY

        if not expected:
            return True

        provided = request.headers.get("X-API-Key", "")

        # compare_digest evita vazar o tamanho/prefixo da chave por timing.
        return hmac.compare_digest(provided, expected)
