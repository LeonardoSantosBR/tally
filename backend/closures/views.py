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
        try:
            limit = min(int(request.query_params.get("limit", 50)), 200)
            skip = max(int(request.query_params.get("skip", 0)), 0)
        except ValueError:
            return Response(
                {"detail": "Parâmetros 'limit'/'skip' devem ser números."},
                status=status.HTTP_400_BAD_REQUEST,
            )

        return Response(repository.list_closures(limit=limit, skip=skip))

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
