from django.db import models
from django.core.validators import MinValueValidator
from decimal import Decimal
from apps.common.models import Farm
from apps.accounts.models import User


class Transaction(models.Model):
    """Transaction model for accounting"""
    CATEGORY_CHOICES = [
        ('Person', 'Person'),
        ('Company', 'Company'),
    ]

    TYPE_CHOICES = [
        ('Normal', 'Normal'),
        ('Urgent', 'Urgent'),
        ('Routine', 'Routine'),
    ]

    TRANSACTION_TYPE_CHOICES = [
        ('Revenue', 'Revenue'),
        ('Expense', 'Expense'),
    ]

    id = models.CharField(max_length=50, primary_key=True)  # Format: H000XXX
    date = models.DateField()
    description = models.CharField(max_length=500)
    category = models.CharField(max_length=20, choices=CATEGORY_CHOICES, default='Person')
    type = models.CharField(max_length=20, choices=TYPE_CHOICES, default='Normal')
    transaction_type = models.CharField(max_length=20, choices=TRANSACTION_TYPE_CHOICES)
    amount = models.DecimalField(
        max_digits=12,
        decimal_places=2,
        validators=[MinValueValidator(Decimal('0.01'))]
    )
    farm = models.ForeignKey(Farm, on_delete=models.SET_NULL, null=True, blank=True, related_name='transactions')
    created_by = models.ForeignKey(User, on_delete=models.SET_NULL, null=True, related_name='created_transactions')
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ['-date', '-created_at']
        verbose_name = 'Transaction'
        verbose_name_plural = 'Transactions'
        indexes = [
            models.Index(fields=['date', 'transaction_type']),
            models.Index(fields=['category']),
        ]

    def __str__(self):
        return f"{self.id} - {self.description} - {self.amount}"


class Payment(models.Model):
    """Payment model for tracking payments"""
    STATUS_CHOICES = [
        ('Pending', 'Pending'),
        ('Paid', 'Paid'),
        ('Overdue', 'Overdue'),
        ('Cancelled', 'Cancelled'),
    ]

    transaction = models.ForeignKey(Transaction, on_delete=models.CASCADE, related_name='payments')
    amount = models.DecimalField(
        max_digits=12,
        decimal_places=2,
        validators=[MinValueValidator(Decimal('0.01'))]
    )
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='Pending')
    due_date = models.DateField(null=True, blank=True)
    paid_date = models.DateField(null=True, blank=True)
    notes = models.TextField(blank=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ['-due_date', '-created_at']
        verbose_name = 'Payment'
        verbose_name_plural = 'Payments'
        indexes = [
            models.Index(fields=['status']),
            models.Index(fields=['due_date']),
        ]

    def __str__(self):
        return f"Payment - {self.transaction.id} - {self.status}"
