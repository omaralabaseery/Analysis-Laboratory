from django.urls import path, include
from rest_framework.routers import DefaultRouter
from apps.tracing.views import TracingItemViewSet

router = DefaultRouter()
router.register(r'items', TracingItemViewSet, basename='tracing-item')

urlpatterns = [
    path('', include(router.urls)),
]
