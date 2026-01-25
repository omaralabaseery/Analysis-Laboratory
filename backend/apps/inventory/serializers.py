from rest_framework import serializers
from apps.inventory.models import Category, InventoryItem, CategoryItem, InventoryItemDetail


class CategorySerializer(serializers.ModelSerializer):
    """Serializer for Category model"""
    
    class Meta:
        model = Category
        fields = ['id', 'name', 'category_id', 'status', 'stock_min', 'stock_max', 
                  'last_produced', 'last_expired', 'quantity', 'notes', 'created_at', 'updated_at']
        read_only_fields = ['id', 'created_at', 'updated_at']


class CategoryItemSerializer(serializers.ModelSerializer):
    """Serializer for CategoryItem model"""
    
    class Meta:
        model = CategoryItem
        fields = ['id', 'name', 'category', 'status', 'created_at', 'updated_at']
        read_only_fields = ['id', 'created_at', 'updated_at']


class InventoryItemDetailSerializer(serializers.ModelSerializer):
    """Serializer for InventoryItemDetail model"""
    
    class Meta:
        model = InventoryItemDetail
        fields = ['id', 'category_item', 'name', 'supplier', 'stock', 'expiration', 
                  'date_received', 'quantity', 'status_tone', 'created_at', 'updated_at']
        read_only_fields = ['id', 'created_at', 'updated_at']


class InventoryItemSerializer(serializers.ModelSerializer):
    """Serializer for InventoryItem model"""
    category = serializers.StringRelatedField(read_only=True)
    category_id = serializers.PrimaryKeyRelatedField(
        queryset=Category.objects.all(), source='category', write_only=True, required=False
    )

    class Meta:
        model = InventoryItem
        fields = ['id', 'name', 'code', 'category', 'category_id', 'status', 'stock_percent', 
                  'min_stock', 'max_stock', 'supplier', 'last_restocked', 'expiry_date', 
                  'notes', 'created_at', 'updated_at']
        read_only_fields = ['id', 'created_at', 'updated_at']
