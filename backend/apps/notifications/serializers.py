from rest_framework import serializers
from apps.notifications.models import Notification


class NotificationSerializer(serializers.ModelSerializer):
    """Serializer for Notification model"""
    user = serializers.StringRelatedField(read_only=True)
    user_id = serializers.PrimaryKeyRelatedField(
        queryset=None, source='user', write_only=True, required=False
    )

    class Meta:
        model = Notification
        fields = ['id', 'user', 'user_id', 'title', 'message', 'type', 'read', 
                  'read_at', 'created_at', 'updated_at']
        read_only_fields = ['id', 'read_at', 'created_at', 'updated_at']

    def __init__(self, *args, **kwargs):
        super().__init__(*args, **kwargs)
        from apps.accounts.models import User
        if self.context.get('request'):
            self.fields['user_id'].queryset = User.objects.all()
