from rest_framework import serializers
from apps.tracing.models import TracingItem
from apps.lab.serializers import SampleSerializer


class TracingItemSerializer(serializers.ModelSerializer):
    """Serializer for TracingItem model"""
    from apps.lab.models import Sample
    from apps.common.models import Farm
    
    sample = SampleSerializer(read_only=True)
    sample_id = serializers.PrimaryKeyRelatedField(
        queryset=Sample.objects.all(), source='sample', write_only=True, required=False
    )
    farm = serializers.StringRelatedField(read_only=True)
    farm_id = serializers.PrimaryKeyRelatedField(
        queryset=Farm.objects.all(), source='farm', write_only=True, required=False
    )

    class Meta:
        model = TracingItem
        fields = ['id', 'sample', 'sample_id', 'farm', 'farm_id', 'test_type', 'priority', 
                  'estimated_completion', 'progress', 'progress_label', 'workflow_steps', 
                  'created_at', 'updated_at']
        read_only_fields = ['id', 'created_at', 'updated_at']
