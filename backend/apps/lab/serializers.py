from rest_framework import serializers
from apps.lab.models import Sample, TestResult


class TestResultSerializer(serializers.ModelSerializer):
    """Serializer for TestResult model"""
    sample = serializers.StringRelatedField(read_only=True)
    
    class Meta:
        model = TestResult
        fields = ['id', 'sample', 'result', 'notes', 'recommendations', 
                  'reviewed_by', 'reviewed_at', 'date_completed', 
                  'created_at', 'updated_at']
        read_only_fields = ['id', 'created_at', 'updated_at']


class SampleSerializer(serializers.ModelSerializer):
    """Serializer for Sample model"""
    from apps.common.models import Farm, Veterinarian
    
    farm = serializers.StringRelatedField(read_only=True)
    farm_id = serializers.PrimaryKeyRelatedField(
        queryset=Farm.objects.all(), source='farm', write_only=True, required=False, allow_null=True
    )
    technician = serializers.StringRelatedField(read_only=True)
    technician_id = serializers.PrimaryKeyRelatedField(
        queryset=Veterinarian.objects.all(), source='technician', write_only=True, required=False, allow_null=True
    )

    class Meta:
        model = Sample
        fields = ['id', 'farm', 'farm_id', 'sample_type', 'test_type', 
                  'priority', 'status', 'technician', 'technician_id', 'date_received', 
                  'notes', 'created_at', 'updated_at']
        read_only_fields = ['id', 'created_at', 'updated_at']
