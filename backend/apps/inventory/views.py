from rest_framework import viewsets, filters
from rest_framework.permissions import IsAuthenticated
from django_filters.rest_framework import DjangoFilterBackend
from apps.inventory.models import Category, InventoryItem, CategoryItem, InventoryItemDetail
from apps.inventory.serializers import CategorySerializer, InventoryItemSerializer, CategoryItemSerializer, InventoryItemDetailSerializer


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
    queryset = InventoryItem.objects.select_related('category').all()
    serializer_class = InventoryItemSerializer
    permission_classes = [IsAuthenticated]
    filter_backends = [DjangoFilterBackend, filters.SearchFilter, filters.OrderingFilter]
    filterset_fields = ['status', 'category', 'supplier']
    search_fields = ['name', 'code', 'category__name']
    ordering_fields = ['name', 'stock_percent', 'created_at']
    ordering = ['name']


class CategoryItemViewSet(viewsets.ModelViewSet):
    """
    ViewSet for managing category items
    """
    queryset = CategoryItem.objects.select_related('category').all()
    serializer_class = CategoryItemSerializer
    permission_classes = [IsAuthenticated]
    filter_backends = [DjangoFilterBackend, filters.SearchFilter, filters.OrderingFilter]
    filterset_fields = ['status', 'category']
    search_fields = ['name', 'category__name']
    ordering_fields = ['name', 'created_at']
    ordering = ['name']


class InventoryItemDetailViewSet(viewsets.ModelViewSet):
    """
    ViewSet for managing inventory item details
    """
    queryset = InventoryItemDetail.objects.select_related('category_item').all()
    serializer_class = InventoryItemDetailSerializer
    permission_classes = [IsAuthenticated]
    filter_backends = [DjangoFilterBackend, filters.SearchFilter, filters.OrderingFilter]
    filterset_fields = ['category_item', 'status_tone', 'supplier']
    search_fields = ['name', 'supplier']
    ordering_fields = ['name', 'stock', 'expiration', 'created_at']
    ordering = ['name']
