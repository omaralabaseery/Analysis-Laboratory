from django.urls import path, include
from rest_framework.routers import DefaultRouter
from apps.lab.views import SampleViewSet, TestResultViewSet

router = DefaultRouter()
router.register(r'samples', SampleViewSet, basename='sample')
router.register(r'test-results', TestResultViewSet, basename='test-result')

urlpatterns = [
    path('', include(router.urls)),
]
