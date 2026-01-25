from rest_framework import viewsets, filters
from rest_framework.permissions import IsAuthenticated
from django_filters.rest_framework import DjangoFilterBackend
from apps.inventory.models import Category, InventoryItem, ItemDetail
from apps.inventory.serializers import CategorySerializer, InventoryItemSerializer, ItemDetailSerializer


class CategoryViewSet(viewsets.ModelViewSet):
    """
    ViewSet for managing categories
    """
    queryset = Category.objects.all()
    serializer_class = CategorySerializer
    permission_classes = [IsAuthenticated]
    filter_backends = [filters.SearchFilter, filters.OrderingFilter]
    search_fields = ['name', 'category_id']
    ordering_fields = ['name', 'created_at']
    ordering = ['name']


class InventoryItemViewSet(viewsets.ModelViewSet):
    """
    ViewSet for managing inventory items
    """
    queryset = InventoryItem.objects.select_related('category').prefetch_related('details').all()
    serializer_class = InventoryItemSerializer
    permission_classes = [IsAuthenticated]
    filter_backends = [DjangoFilterBackend, filters.SearchFilter, filters.OrderingFilter]
    filterset_fields = ['status', 'category', 'supplier']
    search_fields = ['name', 'code', 'category__name']
    ordering_fields = ['name', 'stock_percent', 'created_at']
    ordering = ['name']


class ItemDetailViewSet(viewsets.ModelViewSet):
    """
    ViewSet for managing item details
    """
    queryset = ItemDetail.objects.select_related('inventory_item').all()
    serializer_class = ItemDetailSerializer
    permission_classes = [IsAuthenticated]
    filter_backends = [DjangoFilterBackend, filters.SearchFilter, filters.OrderingFilter]
    filterset_fields = ['inventory_item', 'status_tone', 'supplier']
    search_fields = ['name', 'supplier']
    ordering_fields = ['name', 'stock', 'expiration', 'created_at']
    ordering = ['name']
