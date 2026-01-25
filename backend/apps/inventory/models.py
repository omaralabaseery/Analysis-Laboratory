from django.db import models
from django.core.validators import MinValueValidator, MaxValueValidator


class Category(models.Model):
    """Inventory category model"""
    name = models.CharField(max_length=100, unique=True)
    description = models.TextField(blank=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ['name']
        verbose_name = 'Category'
        verbose_name_plural = 'Categories'

    def __str__(self):
        return self.name


class InventoryItem(models.Model):
    """Main inventory item model"""
    STATUS_CHOICES = [
        ('Good', 'Good'),
        ('Low', 'Low'),
        ('Critical', 'Critical'),
    ]

    name = models.CharField(max_length=200)
    code = models.CharField(max_length=50, unique=True)  # Format: INV-XXX
    category = models.ForeignKey(Category, on_delete=models.SET_NULL, null=True, related_name='items')
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='Good')
    stock_percent = models.IntegerField(
        default=0,
        validators=[MinValueValidator(0), MaxValueValidator(100)]
    )
    min_stock = models.IntegerField(validators=[MinValueValidator(0)])
    max_stock = models.IntegerField(validators=[MinValueValidator(1)])
    supplier = models.CharField(max_length=200, blank=True)
    last_restocked = models.DateField(null=True, blank=True)
    expiry_date = models.DateField(null=True, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ['name']
        verbose_name = 'Inventory Item'
        verbose_name_plural = 'Inventory Items'
        indexes = [
            models.Index(fields=['status']),
            models.Index(fields=['category']),
        ]

    def __str__(self):
        return f"{self.name} ({self.code})"


class CategoryItem(models.Model):
    """Category items within inventory items (e.g., Extraction Kit, Real time PCR)"""
    ACCENT_CHOICES = [
        ('blue', 'Blue'),
        ('purple', 'Purple'),
        ('green', 'Green'),
        ('orange', 'Orange'),
    ]

    inventory_item = models.ForeignKey(InventoryItem, on_delete=models.CASCADE, related_name='category_items')
    name = models.CharField(max_length=200)
    code = models.CharField(max_length=50, blank=True)
    accent = models.CharField(max_length=20, choices=ACCENT_CHOICES, default='blue')
    stock = models.CharField(max_length=50, blank=True)  # Format: "226/300"
    expiry = models.DateField(null=True, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ['name']
        verbose_name = 'Category Item'
        verbose_name_plural = 'Category Items'
        unique_together = ['inventory_item', 'name']

    def __str__(self):
        return f"{self.name} - {self.inventory_item.name}"


class InventoryItemDetail(models.Model):
    """Detailed items for category items (e.g., Extraction Kit List items)"""
    STATUS_TONE_CHOICES = [
        ('good', 'Good'),
        ('warning', 'Warning'),
        ('critical', 'Critical'),
    ]

    category_item = models.ForeignKey(CategoryItem, on_delete=models.CASCADE, related_name='details')
    name = models.CharField(max_length=200)
    supplier = models.CharField(max_length=200, blank=True)
    stock = models.IntegerField(validators=[MinValueValidator(0)])
    expiration = models.DateField()
    date_received = models.DateField()
    quantity = models.IntegerField(
        validators=[MinValueValidator(0), MaxValueValidator(100)],
        help_text="Percentage (0-100)"
    )
    status_tone = models.CharField(max_length=20, choices=STATUS_TONE_CHOICES, default='good')
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ['name']
        verbose_name = 'Inventory Item Detail'
        verbose_name_plural = 'Inventory Item Details'

    def __str__(self):
        return f"{self.name} - {self.category_item.name}"
