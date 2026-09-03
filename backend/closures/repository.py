"""Acesso à coleção `closures`. Nenhuma view fala com o pymongo direto."""

from datetime import date as date_cls
from datetime import datetime, timezone

from bson import ObjectId
from bson.errors import InvalidId
from pymongo import DESCENDING

from .mongo import get_collection


def _round2(value: float) -> float:
    return round(value + 0.0, 2)


def _serialize(doc: dict, *, with_products: bool) -> dict:
    result = {
        "id": str(doc["_id"]),
        "date": doc["date"],
        "closedAt": doc["closedAt"].isoformat(),
        "responsibles": doc["responsibles"],
        "total": doc["total"],
        "totalItems": doc["totalItems"],
    }

    if with_products:
        result["products"] = doc.get("products", [])

    return result


def create_closure(data: dict) -> dict:
    products = [
        {
            "name": product["name"],
            "quantity": product["quantity"],
            "price": _round2(product["price"]),
            "lineTotal": _round2(product["price"] * product["quantity"]),
        }
        for product in data["products"]
    ]

    closed_at = datetime.now(timezone.utc)
    day = data.get("date") or closed_at.date()

    doc = {
        "date": day.isoformat() if isinstance(day, date_cls) else str(day),
        "closedAt": closed_at,
        "responsibles": data["responsibles"],
        "products": products,
        "total": _round2(sum(p["lineTotal"] for p in products)),
        "totalItems": sum(p["quantity"] for p in products),
    }

    doc["_id"] = get_collection().insert_one(doc).inserted_id

    return _serialize(doc, with_products=True)


def list_closures(
    limit: int = 50,
    skip: int = 0,
    year: int | None = None,
    month: int | None = None,
) -> dict:
    # `date` e string ISO (YYYY-MM-DD), entao um range lexicografico filtra
    # ano/mes sem regex e ainda aproveita o indice de `date`.
    query: dict = {}

    if year is not None:
        if month is not None:
            start = f"{year:04d}-{month:02d}"
            end = f"{year + 1:04d}-01" if month == 12 else f"{year:04d}-{month + 1:02d}"
        else:
            start = f"{year:04d}-01"
            end = f"{year + 1:04d}-01"

        query["date"] = {"$gte": start, "$lt": end}

    collection = get_collection()
    cursor = (
        collection.find(query, {"products": 0})
        .sort([("date", DESCENDING), ("closedAt", DESCENDING)])
        .skip(skip)
        .limit(limit)
    )
    items = [_serialize(doc, with_products=False) for doc in cursor]

    return {"count": collection.count_documents(query), "results": items}


def get_closure(closure_id: str) -> dict | None:
    try:
        oid = ObjectId(closure_id)
    except (InvalidId, TypeError):
        return None

    doc = get_collection().find_one({"_id": oid})

    return _serialize(doc, with_products=True) if doc else None


def delete_closure(closure_id: str) -> bool:
    try:
        oid = ObjectId(closure_id)
    except (InvalidId, TypeError):
        return False

    return get_collection().delete_one({"_id": oid}).deleted_count == 1
