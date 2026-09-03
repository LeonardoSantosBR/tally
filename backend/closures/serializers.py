from rest_framework import serializers


class ProductSerializer(serializers.Serializer):
    name = serializers.CharField(max_length=120, trim_whitespace=True)
    quantity = serializers.IntegerField(min_value=1)
    price = serializers.FloatField(min_value=0)


class ClosureCreateSerializer(serializers.Serializer):
    """Valida o payload do 'Fechar dia'.

    `total` e `totalItems` NÃO são aceitos do cliente: são recalculados a partir
    de `products` para o servidor ser a fonte da verdade do dinheiro.
    """

    date = serializers.DateField(required=False)
    responsibles = serializers.CharField(
        min_length=2, max_length=120, trim_whitespace=True
    )
    products = serializers.ListField(child=ProductSerializer(), allow_empty=False)
