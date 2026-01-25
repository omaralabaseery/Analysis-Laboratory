from rest_framework import viewsets, filters
from rest_framework.permissions import IsAuthenticated
from django_filters.rest_framework import DjangoFilterBackend
from apps.clinic.models import Appointment, Request
from apps.clinic.serializers import AppointmentSerializer, RequestSerializer


class AppointmentViewSet(viewsets.ModelViewSet):
    """
    ViewSet for managing appointments
    """
    queryset = Appointment.objects.select_related('farm', 'veterinarian').all()
    serializer_class = AppointmentSerializer
    permission_classes = [IsAuthenticated]
    filter_backends = [DjangoFilterBackend, filters.SearchFilter, filters.OrderingFilter]
    filterset_fields = ['status', 'category', 'date', 'veterinarian']
    search_fields = ['id', 'patient_name', 'contact_person', 'reason']
    ordering_fields = ['date', 'time', 'created_at']
    ordering = ['-date', '-time']


class RequestViewSet(viewsets.ModelViewSet):
    """
    ViewSet for managing requests
    """
    queryset = Request.objects.select_related('farm_name').all()
    serializer_class = RequestSerializer
    permission_classes = [IsAuthenticated]
    filter_backends = [DjangoFilterBackend, filters.SearchFilter, filters.OrderingFilter]
    filterset_fields = ['category', 'date', 'rearing_type', 'bird_type', 'analysis']
    search_fields = ['farm__name', 'unit', 'sample_number']
    ordering_fields = ['date', 'created_at']
    ordering = ['-date']
