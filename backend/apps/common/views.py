from rest_framework import viewsets
from rest_framework.permissions import IsAuthenticated
from apps.common.models import Farm
from apps.common.serializers import FarmSerializer


class FarmViewSet(viewsets.ModelViewSet):
    """
    ViewSet for managing farms
    """
    queryset = Farm.objects.all()
    serializer_class = FarmSerializer
    permission_classes = [IsAuthenticated]
