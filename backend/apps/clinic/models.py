from django.db import models
from django.core.validators import MinValueValidator
from apps.common.models import Farm, Contact, Veterinarian
from apps.accounts.models import User


class Appointment(models.Model):
    """Appointment model for clinic management"""
    CATEGORY_CHOICES = [
        ('Company', 'Company'),
        ('Person', 'Person'),
    ]
    
    STATUS_CHOICES = [
        ('Update', 'Update'),
        ('Today', 'Today'),
        ('Past', 'Past'),
        ('Cancelled', 'Cancelled'),
    ]

    id = models.CharField(max_length=50, primary_key=True)  # Format: A-YYYY-XXX
    farm = models.ForeignKey(Farm, on_delete=models.CASCADE, related_name='appointments')
    contact = models.ForeignKey(Contact, on_delete=models.SET_NULL, null=True, blank=True, related_name='appointments')
    patient_name = models.CharField(max_length=200)  # Can be farm name or person name
    contact_person = models.CharField(max_length=200)
    phone_number = models.CharField(max_length=17)
    date = models.DateField()
    time = models.TimeField()
    category = models.CharField(max_length=20, choices=CATEGORY_CHOICES, default='Company')
    reason = models.CharField(max_length=200)
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='Today')
    veterinarian = models.ForeignKey(Veterinarian, on_delete=models.SET_NULL, null=True, blank=True, related_name='appointments')
    duration = models.IntegerField(default=60, validators=[MinValueValidator(1)])  # Duration in minutes
    notes = models.TextField(blank=True)
    flock_size = models.CharField(max_length=50, blank=True)
    flock_age = models.CharField(max_length=50, blank=True)
    previous_visit = models.DateField(null=True, blank=True)
    created_by = models.ForeignKey(User, on_delete=models.SET_NULL, null=True, related_name='created_appointments')
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ['-date', '-time']
        verbose_name = 'Appointment'
        verbose_name_plural = 'Appointments'
        indexes = [
            models.Index(fields=['date', 'status']),
            models.Index(fields=['farm']),
        ]

    def __str__(self):
        return f"{self.id} - {self.patient_name} - {self.date}"


class Request(models.Model):
    """Request model for clinic requests"""
    CATEGORY_CHOICES = [
        ('Company', 'Company'),
        ('Person', 'Person'),
    ]

    farm = models.ForeignKey(Farm, on_delete=models.CASCADE, related_name='requests')
    unit = models.CharField(max_length=100, blank=True)
    date = models.DateField()
    rearing_type = models.CharField(max_length=100, blank=True)
    quantity = models.IntegerField(null=True, blank=True)
    bird_type = models.CharField(max_length=100, blank=True)
    age = models.CharField(max_length=50, blank=True)
    analysis = models.CharField(max_length=200, blank=True)
    sample_number = models.CharField(max_length=100, blank=True)
    number_of_batches = models.IntegerField(null=True, blank=True)
    number_of_cycles = models.IntegerField(null=True, blank=True)
    category = models.CharField(max_length=20, choices=CATEGORY_CHOICES, default='Company')
    mortality_sequence = models.TextField(blank=True)
    production_sequence = models.TextField(blank=True)
    lighting = models.TextField(blank=True)
    medications = models.TextField(blank=True)
    complaint = models.TextField(blank=True)
    diagnosis = models.TextField(blank=True)
    sensitivity_test_result = models.TextField(blank=True)
    treatment = models.TextField(blank=True)
    created_by = models.ForeignKey(User, on_delete=models.SET_NULL, null=True, related_name='created_requests')
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ['-date', '-created_at']
        verbose_name = 'Request'
        verbose_name_plural = 'Requests'

    def __str__(self):
        return f"Request - {self.farm.name} - {self.date}"
