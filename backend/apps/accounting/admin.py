from django.contrib import admin
from apps.accounting.models import Transaction, Payment


@admin.register(Transaction)
class TransactionAdmin(admin.ModelAdmin):
    list_display = ['id', 'date', 'description', 'transaction_type', 'category', 'type', 'amount', 'farm']
    list_filter = ['transaction_type', 'category', 'type', 'date']
    search_fields = ['id', 'description']
    date_hierarchy = 'date'
    readonly_fields = ['created_at', 'updated_at']


@admin.register(Payment)
class PaymentAdmin(admin.ModelAdmin):
    list_display = ['transaction', 'amount', 'status', 'due_date', 'paid_date']
    list_filter = ['status', 'due_date']
    search_fields = ['transaction__id', 'notes']
    date_hierarchy = 'due_date'
    readonly_fields = ['created_at', 'updated_at']
