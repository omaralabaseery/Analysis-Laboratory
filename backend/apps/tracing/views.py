from rest_framework import viewsets, filters
from rest_framework.permissions import IsAuthenticated
from django_filters.rest_framework import DjangoFilterBackend
from apps.tracing.models import TracingItem
from apps.tracing.serializers import TracingItemSerializer


class TracingItemViewSet(viewsets.ModelViewSet):
    """
    ViewSet for managing tracing items
    """
    queryset = TracingItem.objects.select_related('sample', 'farm').all()
    serializer_class = TracingItemSerializer
    permission_classes = [IsAuthenticated]
    filter_backends = [DjangoFilterBackend, filters.SearchFilter, filters.OrderingFilter]
    filterset_fields = ['priority', 'progress', 'test_type']
    search_fields = ['sample__id', 'farm__name', 'test_type']
    ordering_fields = ['progress', 'created_at', 'updated_at']
    ordering = ['-created_at']
