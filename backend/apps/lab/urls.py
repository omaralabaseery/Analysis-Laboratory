from django.urls import path, include
from rest_framework.routers import DefaultRouter
from apps.lab.views import SampleViewSet, TestViewSet

router = DefaultRouter()
router.register(r'samples', SampleViewSet, basename='sample')
router.register(r'tests', TestViewSet, basename='test')

urlpatterns = [
    path('', include(router.urls)),
]
