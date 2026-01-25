from rest_framework import serializers
from apps.clinic.models import Appointment, Request
from apps.common.models import Farm, Veterinarian


class AppointmentSerializer(serializers.ModelSerializer):
    """Serializer for Appointment model"""
    farm = serializers.StringRelatedField(read_only=True)
    farm_id = serializers.PrimaryKeyRelatedField(
        queryset=Farm.objects.all(), source='farm', write_only=True, required=False, allow_null=True
    )
    veterinarian = serializers.StringRelatedField(read_only=True)
    veterinarian_id = serializers.PrimaryKeyRelatedField(
        queryset=Veterinarian.objects.all(), source='veterinarian', write_only=True, required=False, allow_null=True
    )

    class Meta:
        model = Appointment
        fields = ['id', 'farm', 'farm_id', 'patient_name', 'contact_person', 
                  'phone_number', 'date', 'time', 'category', 'reason', 'status', 
                  'veterinarian', 'veterinarian_id', 'duration', 'notes', 'flock_size', 
                  'flock_age', 'previous_visit', 'created_at', 'updated_at']
        read_only_fields = ['id', 'created_at', 'updated_at']


class RequestSerializer(serializers.ModelSerializer):
    """Serializer for Request model"""
    farm = serializers.StringRelatedField(read_only=True)
    farm_id = serializers.PrimaryKeyRelatedField(
        queryset=Farm.objects.all(), source='farm', write_only=True, required=False, allow_null=True
    )

    class Meta:
        model = Request
        fields = ['id', 'farm', 'farm_id', 'unit', 'date', 'rearing_type', 
                  'quantity', 'bird_type', 'age', 'analysis', 'sample_number', 
                  'number_of_batches', 'number_of_cycles', 'category', 'mortality_sequence', 
                  'production_sequence', 'lighting', 'medications', 'complaint', 'diagnosis', 
                  'sensitivity_test_result', 'treatment', 'created_at', 'updated_at']
        read_only_fields = ['id', 'created_at', 'updated_at']
