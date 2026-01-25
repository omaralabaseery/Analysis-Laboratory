from rest_framework import serializers
from apps.accounting.models import Transaction


class TransactionSerializer(serializers.ModelSerializer):
    """Serializer for Transaction model"""
    
    class Meta:
        model = Transaction
        fields = ['id', 'transaction_id', 'type', 'amount', 'description', 'date', 
                  'status', 'payment_method', 'reference_number', 'notes', 
                  'created_at', 'updated_at']
        read_only_fields = ['id', 'created_at', 'updated_at']
