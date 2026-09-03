"""Cliente MongoDB compartilhado.

MongoClient já mantém um pool interno e é thread-safe, então é criado uma única
vez em nível de módulo e reaproveitado por todas as requisições.
"""

from django.conf import settings
from pymongo import DESCENDING, MongoClient

_client: MongoClient | None = None


def get_client() -> MongoClient:
    global _client

    if _client is None:
        _client = MongoClient(settings.MONGO_URI, tz_aware=True)

    return _client


def get_collection(name: str = "closures"):
    return get_client()[settings.MONGO_DB][name]


def ensure_indexes() -> None:
    """Idempotente: o Mongo ignora a criação se o índice já existe."""
    get_collection().create_index([("date", DESCENDING)], name="date_desc")
