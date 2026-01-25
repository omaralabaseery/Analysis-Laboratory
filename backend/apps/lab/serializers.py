from rest_framework import serializers
from apps.lab.models import Sample, Test


class TestSerializer(serializers.ModelSerializer):
    """Serializer for Test model"""
    
    class Meta:
        model = Test
        fields = ['id', 'name', 'description', 'price', 'created_at', 'updated_at']
        read_only_fields = ['id', 'created_at', 'updated_at']


class SampleSerializer(serializers.ModelSerializer):
    """Serializer for Sample model"""
    farm = serializers.StringRelatedField(read_only=True)
    farm_id = serializers.PrimaryKeyRelatedField(
        queryset=None, source='farm', write_only=True, required=False, allow_null=True
    )
    technician = serializers.StringRelatedField(read_only=True)
    technician_id = serializers.PrimaryKeyRelatedField(
        queryset=None, source='technician', write_only=True, required=False, allow_null=True
    )

    class Meta:
        model = Sample
        fields = ['id', 'farm', 'farm_id', 'sample_type', 'test_type', 
                  'priority', 'status', 'technician', 'technician_id', 'date_received', 
                  'notes', 'created_at', 'updated_at']
        read_only_fields = ['id', 'created_at', 'updated_at']

    def __init__(self, *args, **kwargs):
        super().__init__(*args, **kwargs)
        from apps.common.models import Farm, Veterinarian
        if self.context.get('request'):
            self.fields['farm_id'].queryset = Farm.objects.all()
            self.fields['technician_id'].queryset = Veterinarian.objects.all()
