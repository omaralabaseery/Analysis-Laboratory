from django.contrib import admin
from apps.inventory.models import Category, InventoryItem, CategoryItem, InventoryItemDetail


@admin.register(Category)
class CategoryAdmin(admin.ModelAdmin):
    list_display = ['name', 'description', 'created_at']
    list_filter = ['created_at']
    search_fields = ['name', 'description']
    readonly_fields = ['created_at', 'updated_at']


@admin.register(InventoryItem)
class InventoryItemAdmin(admin.ModelAdmin):
    list_display = ['name', 'code', 'category', 'status', 'stock_percent', 'min_stock', 'max_stock', 'supplier']
    list_filter = ['status', 'category', 'supplier']
    search_fields = ['name', 'code', 'category__name']
    readonly_fields = ['created_at', 'updated_at']


@admin.register(CategoryItem)
class CategoryItemAdmin(admin.ModelAdmin):
    list_display = ['name', 'inventory_item', 'code', 'accent', 'stock', 'expiry', 'created_at']
    list_filter = ['accent', 'inventory_item', 'created_at']
    search_fields = ['name', 'code', 'inventory_item__name']
    readonly_fields = ['created_at', 'updated_at']


@admin.register(InventoryItemDetail)
class InventoryItemDetailAdmin(admin.ModelAdmin):
    list_display = ['name', 'category_item', 'supplier', 'stock', 'expiration', 'status_tone']
    list_filter = ['category_item', 'status_tone', 'supplier', 'expiration']
    search_fields = ['name', 'supplier', 'category_item__name']
    readonly_fields = ['created_at', 'updated_at']
