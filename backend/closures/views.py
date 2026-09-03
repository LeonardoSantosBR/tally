from django.http import JsonResponse
from rest_framework import status
from rest_framework.response import Response
from rest_framework.views import APIView

from . import repository
from .serializers import ClosureCreateSerializer


def health(_request):
    """Sem autenticação: usado por deploy/monitoramento."""
    from pymongo.errors import PyMongoError

    from .mongo import get_client

    try:
        get_client().admin.command("ping")
        mongo_ok = True
    except PyMongoError:
        mongo_ok = False

    return JsonResponse(
        {"status": "ok" if mongo_ok else "degraded", "mongo": mongo_ok},
        status=200 if mongo_ok else 503,
    )


class ClosureListCreate(APIView):
    def get(self, request):
        params = request.query_params

        try:
            limit = min(int(params.get("limit", 50)), 200)
            skip = max(int(params.get("skip", 0)), 0)
            year = int(params["year"]) if "year" in params else None
            month = int(params["month"]) if "month" in params else None
        except ValueError:
            return Response(
                {"detail": "Parâmetros 'limit'/'skip'/'year'/'month' devem ser números."},
                status=status.HTTP_400_BAD_REQUEST,
            )

        if month is not None and not 1 <= month <= 12:
            return Response(
                {"detail": "'month' deve estar entre 1 e 12."},
                status=status.HTTP_400_BAD_REQUEST,
            )

        if month is not None and year is None:
            return Response(
                {"detail": "'month' exige 'year'."},
                status=status.HTTP_400_BAD_REQUEST,
            )

        return Response(
            repository.list_closures(limit=limit, skip=skip, year=year, month=month)
        )

    def post(self, request):
        serializer = ClosureCreateSerializer(data=request.data)

        if not serializer.is_valid():
            return Response(
                {"detail": "Dados inválidos.", "errors": serializer.errors},
                status=status.HTTP_400_BAD_REQUEST,
            )

        created = repository.create_closure(serializer.validated_data)

        return Response(created, status=status.HTTP_201_CREATED)


class ClosureDetail(APIView):
    def get(self, _request, closure_id: str):
        closure = repository.get_closure(closure_id)

        if closure is None:
            return Response(
                {"detail": "Fechamento não encontrado."},
                status=status.HTTP_404_NOT_FOUND,
            )

        return Response(closure)

    def delete(self, _request, closure_id: str):
        if not repository.delete_closure(closure_id):
            return Response(
                {"detail": "Fechamento não encontrado."},
                status=status.HTTP_404_NOT_FOUND,
            )

        return Response(status=status.HTTP_204_NO_CONTENT)
