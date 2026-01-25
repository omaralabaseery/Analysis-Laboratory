from rest_framework import serializers
from django.contrib.auth.password_validation import validate_password
from rest_framework_simplejwt.serializers import TokenObtainPairSerializer
from apps.accounts.models import User


class UserSerializer(serializers.ModelSerializer):
    """Serializer for User model"""
    
    class Meta:
        model = User
        fields = ['id', 'username', 'email', 'first_name', 'last_name', 'phone_number', 
                  'is_active', 'date_joined', 'created_at', 'updated_at']
        read_only_fields = ['id', 'date_joined', 'created_at', 'updated_at']
        extra_kwargs = {
            'password': {'write_only': True, 'required': False}
        }

    def create(self, validated_data):
        password = validated_data.pop('password', None)
        user = User(**validated_data)
        if password:
            user.set_password(password)
        user.save()
        return user

    def update(self, instance, validated_data):
        password = validated_data.pop('password', None)
        for attr, value in validated_data.items():
            setattr(instance, attr, value)
        if password:
            instance.set_password(password)
        instance.save()
        return instance


class CustomTokenObtainPairSerializer(TokenObtainPairSerializer):
    """Custom token serializer that accepts email instead of username"""
    username_field = 'email'

    def validate(self, attrs):
        # Use email as the username field
        credentials = {
            'email': attrs.get('email'),
            'password': attrs.get('password')
        }
        
        if not credentials['email']:
            raise serializers.ValidationError('Email is required.')
        if not credentials['password']:
            raise serializers.ValidationError('Password is required.')
        
        # Authenticate using email
        from django.contrib.auth import authenticate
        user = authenticate(
            request=self.context.get('request'),
            username=credentials['email'],
            password=credentials['password']
        )
        
        if not user:
            raise serializers.ValidationError('Invalid email or password.')
        
        if not user.is_active:
            raise serializers.ValidationError('User account is disabled.')
        
        refresh = self.get_token(user)
        
        data = {
            'refresh': str(refresh),
            'access': str(refresh.access_token),
            'user': {
                'id': user.id,
                'email': user.email,
                'username': user.username,
                'first_name': user.first_name,
                'last_name': user.last_name,
                'phone_number': user.phone_number,
            }
        }
        
        return data


class UserRegistrationSerializer(serializers.ModelSerializer):
    """Serializer for user registration - matches frontend requirements"""
    password = serializers.CharField(write_only=True, required=True, validators=[validate_password])
    confirmPassword = serializers.CharField(write_only=True, required=True, label='Confirm Password')
    name = serializers.CharField(write_only=True, required=True, help_text='Full name')
    phone = serializers.CharField(write_only=True, required=False, allow_blank=True, source='phone_number')

    class Meta:
        model = User
        fields = ['name', 'email', 'phone', 'password', 'confirmPassword']

    def validate(self, attrs):
        if attrs['password'] != attrs['confirmPassword']:
            raise serializers.ValidationError({"password": "Password fields didn't match."})
        return attrs

    def create(self, validated_data):
        # Extract name and split into first_name and last_name
        name = validated_data.pop('name', '')
        name_parts = name.strip().split(' ', 1)
        first_name = name_parts[0] if name_parts else ''
        last_name = name_parts[1] if len(name_parts) > 1 else ''
        
        # Generate username from email (before @)
        email = validated_data.get('email')
        username = email.split('@')[0] if email else f"user_{User.objects.count() + 1}"
        
        # Ensure username is unique
        base_username = username
        counter = 1
        while User.objects.filter(username=username).exists():
            username = f"{base_username}{counter}"
            counter += 1
        
        # Remove confirmPassword and phone (will be handled via source)
        validated_data.pop('confirmPassword')
        phone_number = validated_data.pop('phone_number', '')
        
        # Create user
        user = User.objects.create_user(
            username=username,
            email=email,
            password=validated_data['password'],
            first_name=first_name,
            last_name=last_name,
            phone_number=phone_number,
        )
        return user
