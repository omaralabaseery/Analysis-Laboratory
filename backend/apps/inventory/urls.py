from django.urls import path, include
from rest_framework.routers import DefaultRouter
from apps.inventory.views import CategoryViewSet, InventoryItemViewSet, CategoryItemViewSet, InventoryItemDetailViewSet

router = DefaultRouter()
router.register(r'categories', CategoryViewSet, basename='category')
router.register(r'items', InventoryItemViewSet, basename='inventory-item')
router.register(r'category-items', CategoryItemViewSet, basename='category-item')
router.register(r'item-details', InventoryItemDetailViewSet, basename='inventory-item-detail')

urlpatterns = [
    path('', include(router.urls)),
]
