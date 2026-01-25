from django.contrib import admin
from apps.accounting.models import Transaction


@admin.register(Transaction)
class TransactionAdmin(admin.ModelAdmin):
    list_display = ['transaction_id', 'type', 'amount', 'status', 'payment_method', 'date']
    list_filter = ['type', 'status', 'payment_method', 'date']
    search_fields = ['transaction_id', 'description', 'reference_number']
    date_hierarchy = 'date'
    readonly_fields = ['created_at', 'updated_at']
