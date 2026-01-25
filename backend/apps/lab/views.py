from rest_framework import viewsets, filters
from rest_framework.permissions import IsAuthenticated
from django_filters.rest_framework import DjangoFilterBackend
from apps.lab.models import Sample, Test
from apps.lab.serializers import SampleSerializer, TestSerializer


class SampleViewSet(viewsets.ModelViewSet):
    """
    ViewSet for managing samples
    """
    queryset = Sample.objects.select_related('farm', 'technician').all()
    serializer_class = SampleSerializer
    permission_classes = [IsAuthenticated]
    filter_backends = [DjangoFilterBackend, filters.SearchFilter, filters.OrderingFilter]
    filterset_fields = ['status', 'priority', 'sample_type', 'test_type', 'technician', 'date_received']
    search_fields = ['id', 'farm__name', 'test_type']
    ordering_fields = ['date_received', 'created_at', 'priority']
    ordering = ['-date_received']


class TestViewSet(viewsets.ModelViewSet):
    """
    ViewSet for managing tests
    """
    queryset = Test.objects.all()
    serializer_class = TestSerializer
    permission_classes = [IsAuthenticated]
    filter_backends = [filters.SearchFilter, filters.OrderingFilter]
    search_fields = ['name', 'description']
    ordering_fields = ['name', 'price', 'created_at']
    ordering = ['name']
