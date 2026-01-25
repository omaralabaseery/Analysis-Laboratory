from rest_framework import serializers
from apps.tracing.models import TracingItem
from apps.lab.serializers import SampleSerializer


class TracingItemSerializer(serializers.ModelSerializer):
    """Serializer for TracingItem model"""
    sample = SampleSerializer(read_only=True)
    sample_id = serializers.PrimaryKeyRelatedField(
        queryset=None, source='sample', write_only=True, required=False
    )
    farm = serializers.StringRelatedField(read_only=True)
    farm_id = serializers.PrimaryKeyRelatedField(
        queryset=None, source='farm', write_only=True, required=False
    )

    class Meta:
        model = TracingItem
        fields = ['id', 'sample', 'sample_id', 'farm', 'farm_id', 'test_type', 'priority', 
                  'estimated_completion', 'progress', 'progress_label', 'workflow_steps', 
                  'created_at', 'updated_at']
        read_only_fields = ['id', 'created_at', 'updated_at']

    def __init__(self, *args, **kwargs):
        super().__init__(*args, **kwargs)
        from apps.lab.models import Sample
        from apps.common.models import Farm
        if self.context.get('request'):
            self.fields['sample_id'].queryset = Sample.objects.all()
            self.fields['farm_id'].queryset = Farm.objects.all()
