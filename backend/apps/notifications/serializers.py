from rest_framework import serializers
from apps.notifications.models import Notification


class NotificationSerializer(serializers.ModelSerializer):
    """Serializer for Notification model"""
    from apps.accounts.models import User
    
    user = serializers.StringRelatedField(read_only=True)
    user_id = serializers.PrimaryKeyRelatedField(
        queryset=User.objects.all(), source='user', write_only=True, required=False
    )

    class Meta:
        model = Notification
        fields = ['id', 'user', 'user_id', 'title', 'message', 'type', 'read', 
                  'read_at', 'created_at', 'updated_at']
        read_only_fields = ['id', 'read_at', 'created_at', 'updated_at']
