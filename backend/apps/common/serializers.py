from rest_framework import serializers
from apps.common.models import Farm


class FarmSerializer(serializers.ModelSerializer):
    """Serializer for Farm model"""
    
    class Meta:
        model = Farm
        fields = ['id', 'name', 'address', 'contact_person', 'phone_number', 'email', 'created_at', 'updated_at']
        read_only_fields = ['id', 'created_at', 'updated_at']
