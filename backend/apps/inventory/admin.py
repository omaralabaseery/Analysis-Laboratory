from django.contrib import admin
from apps.inventory.models import Category, InventoryItem, ItemDetail


@admin.register(Category)
class CategoryAdmin(admin.ModelAdmin):
    list_display = ['name', 'category_id', 'status', 'quantity', 'created_at']
    list_filter = ['status', 'created_at']
    search_fields = ['name', 'category_id']
    readonly_fields = ['created_at', 'updated_at']


@admin.register(InventoryItem)
class InventoryItemAdmin(admin.ModelAdmin):
    list_display = ['name', 'code', 'category', 'status', 'stock_percent', 'min_stock', 'max_stock', 'supplier']
    list_filter = ['status', 'category', 'supplier']
    search_fields = ['name', 'code', 'category__name']
    readonly_fields = ['created_at', 'updated_at']


@admin.register(ItemDetail)
class ItemDetailAdmin(admin.ModelAdmin):
    list_display = ['name', 'inventory_item', 'supplier', 'stock', 'expiration', 'status_tone']
    list_filter = ['inventory_item', 'status_tone', 'supplier', 'expiration']
    search_fields = ['name', 'supplier', 'inventory_item__name']
    readonly_fields = ['created_at', 'updated_at']
