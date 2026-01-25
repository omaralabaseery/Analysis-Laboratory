from django.urls import path, include
from rest_framework.routers import DefaultRouter
from apps.clinic.views import AppointmentViewSet, RequestViewSet

router = DefaultRouter()
router.register(r'appointments', AppointmentViewSet, basename='appointment')
router.register(r'requests', RequestViewSet, basename='request')

urlpatterns = [
    path('', include(router.urls)),
]
