from django.apps import AppConfig


class ClosuresConfig(AppConfig):
    name = "closures"

    def ready(self):
        """Cria os índices no boot. Falha de rede aqui não pode derrubar o app."""
        from pymongo.errors import PyMongoError

        from .mongo import ensure_indexes

        try:
            ensure_indexes()
        except PyMongoError:
            pass
