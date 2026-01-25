from django.db import models
from django.core.validators import EmailValidator, RegexValidator


class Farm(models.Model):
    """Farm model for storing farm information"""
    name = models.CharField(max_length=200, unique=True)
    address = models.TextField()
    city = models.CharField(max_length=100, blank=True)
    country = models.CharField(max_length=100, default='Egypt')
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ['name']
        verbose_name = 'Farm'
        verbose_name_plural = 'Farms'

    def __str__(self):
        return self.name


class Contact(models.Model):
    """Contact person model"""
    farm = models.ForeignKey(Farm, on_delete=models.CASCADE, related_name='contacts')
    name = models.CharField(max_length=200)
    phone_regex = RegexValidator(
        regex=r'^\+?1?\d{9,15}$',
        message="Phone number must be entered in the format: '+999999999'. Up to 15 digits allowed."
    )
    phone_number = models.CharField(validators=[phone_regex], max_length=17, blank=True)
    email = models.EmailField(validators=[EmailValidator()], blank=True)
    is_primary = models.BooleanField(default=False)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ['-is_primary', 'name']
        verbose_name = 'Contact'
        verbose_name_plural = 'Contacts'

    def __str__(self):
        return f"{self.name} - {self.farm.name}"


class Veterinarian(models.Model):
    """Veterinarian/Technician model"""
    name = models.CharField(max_length=200)
    title = models.CharField(max_length=50, default='Dr.')
    email = models.EmailField(validators=[EmailValidator()], blank=True)
    phone_regex = RegexValidator(
        regex=r'^\+?1?\d{9,15}$',
        message="Phone number must be entered in the format: '+999999999'. Up to 15 digits allowed."
    )
    phone_number = models.CharField(validators=[phone_regex], max_length=17, blank=True)
    specialization = models.CharField(max_length=200, blank=True)
    is_active = models.BooleanField(default=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ['name']
        verbose_name = 'Veterinarian'
        verbose_name_plural = 'Veterinarians'

    def __str__(self):
        return f"{self.title} {self.name}"
