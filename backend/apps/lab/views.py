from rest_framework import viewsets, filters
from rest_framework.permissions import IsAuthenticated
from django_filters.rest_framework import DjangoFilterBackend
from apps.lab.models import Sample, TestResult
from apps.lab.serializers import SampleSerializer, TestResultSerializer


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


class TestResultViewSet(viewsets.ModelViewSet):
    """
    ViewSet for managing test results
    """
    queryset = TestResult.objects.select_related('sample', 'reviewed_by').all()
    serializer_class = TestResultSerializer
    permission_classes = [IsAuthenticated]
    filter_backends = [DjangoFilterBackend, filters.SearchFilter, filters.OrderingFilter]
    filterset_fields = ['result', 'reviewed_by', 'date_completed']
    search_fields = ['sample__id', 'notes', 'recommendations']
    ordering_fields = ['reviewed_at', 'date_completed', 'created_at']
    ordering = ['-reviewed_at']
